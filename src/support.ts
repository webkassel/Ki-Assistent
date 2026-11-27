import type { Analysis, Device, IssueKind, Ticket } from './data';

const pause = (ms: number) => new Promise(resolve => window.setTimeout(resolve, ms));
export const analysisSteps = ['E-Mail wird analysiert','Kunde und Immobilie werden identifiziert','Zugehörige Geräte werden im Backend gesucht','Gerätedaten und Fehlercodes werden überprüft','Ursache wird ermittelt','Individuelle Support-Antwort wird erstellt'];
export async function fetchDevice(deviceId: string, customerEmail: string, devices: Device[]): Promise<Device | undefined> {
  await pause(420);
  return devices.find(d => d.deviceId.toLowerCase() === deviceId.trim().toLowerCase()) ?? devices.find(d => d.customerEmail.toLowerCase() === customerEmail.toLowerCase());
}
export function deriveAnalysis(ticket: Ticket, device?: Device): Analysis {
 const text = `${ticket.subject} ${ticket.message}`.toLowerCase();
 const billingIntent = /abrechnung|heizkosten|verbrauch|kosten|zähler/.test(text);
 let kind: IssueKind = 'unknown';
 if (billingIntent) kind = 'billing';
 else if (device?.errorCode === 'LOW_BATTERY' || (device && device.batteryLevel < 15)) kind = 'battery';
 else if (device?.status === 'offline' || device?.errorCode) kind = 'fault';
 else if (/heiz|thermostat|warm|kalt/.test(text) && device && device.temperature < device.targetTemperature - 1) kind = 'fault';
 else if (/heiz|thermostat|warm|kalt/.test(text)) kind = 'fault';
 const facts = device ? [
  `Backend bestätigt: ${device.deviceType} ${device.deviceId} · ${device.room}`,
  `Ist ${device.temperature} °C / Soll ${device.targetTemperature} °C`,
  `Batteriestand ${device.batteryLevel} % · Status ${device.status === 'online' ? 'online' : device.status === 'warning' ? 'Warnung' : 'offline'}`,
  ...(device.errorCode ? [`Fehlercode ${device.errorCode}`] : []),
  ...(kind === 'billing' ? [`Erfasster Verbrauch ${device.meterUsage ?? 'nicht verfügbar'} kWh · Vorjahr ${device.previousUsage ?? 'nicht verfügbar'} kWh`] : [])
 ] : ['Kein passendes Gerät in den Demo-Backend-Daten gefunden.'];
 let cause = '', action = '', reply = '';
 if (kind === 'battery') {
  cause = `Der Batteriestand des Thermostats liegt bei ${device?.batteryLevel} %. Der Backend-Fehlercode ${device?.errorCode} weist auf eine niedrige Batteriespannung hin.`;
  action = 'Batterien des Thermostats ersetzen und anschließend prüfen, ob der Heizkörper wieder auf die Solltemperatur regelt.';
  reply = `Guten Tag ${ticket.customerName.split(' ')[0]},\n\nvielen Dank für Ihre Nachricht. Wir haben das Thermostat ${device?.deviceId} im ${device?.room} überprüft. Der Batteriestand beträgt ${device?.batteryLevel} %; das Gerät meldet den Fehlercode ${device?.errorCode}. Das erklärt wahrscheinlich, warum der Heizkörper nicht warm wird.\n\nBitte tauschen Sie die Batterien aus und prüfen Sie danach erneut die Funktion. Sollte das Problem bestehen bleiben, melden Sie sich gerne bei uns.\n\nMit freundlichen Grüßen\nIhr Smartrplace Support-Team`;
 } else if (kind === 'fault') {
  cause = device?.errorCode ? `Die Batterien sind mit ${device.batteryLevel} % ausreichend geladen. Das Backend meldet jedoch ${device.errorCode}; das Gerät ist ${device.status === 'offline' ? 'offline' : 'gestört'}.` : `Das Thermostat erreicht trotz Sollwert ${device?.targetTemperature} °C nur ${device?.temperature} °C. Die Messwerte deuten auf eine technische Störung hin.`;
  action = 'Kommunikation und Ventil des Geräts technisch prüfen lassen. Ein Batteriewechsel ist anhand der Messwerte derzeit nicht angezeigt.';
  reply = `Guten Tag ${ticket.customerName.split(' ')[0]},\n\nvielen Dank für Ihre Nachricht. Wir haben das Thermostat ${device?.deviceId} im ${device?.room} geprüft. Die Batterien sind mit ${device?.batteryLevel} % in Ordnung. Im Backend ist allerdings der Fehlercode ${device?.errorCode ?? 'TEMPERATURABWEICHUNG'} hinterlegt; die aktuelle Temperatur liegt bei ${device?.temperature} °C statt der eingestellten ${device?.targetTemperature} °C.\n\nWir empfehlen eine technische Prüfung der Gerätekommunikation und des Ventils. Unser Support-Team stimmt gerne die nächsten Schritte mit Ihnen ab.\n\nMit freundlichen Grüßen\nIhr Smartrplace Support-Team`;
 } else if (kind === 'billing') {
  const usage=device?.meterUsage, prior=device?.previousUsage;
  const delta=usage && prior ? Math.round((usage-prior)/prior*100) : undefined;
  cause = usage && prior ? `Der Demo-Zähler erfasst ${usage} kWh gegenüber ${prior} kWh im Vorjahreszeitraum${delta !== undefined ? ` (${delta > 0 ? '+' : ''}${delta} %)` : ''}. Die Abweichung sollte anhand der Ablesezeiträume und Verbrauchsdaten nachvollzogen werden.` : 'Für eine belastbare Einschätzung müssen die Verbrauchsdaten und Ablesezeiträume abgeglichen werden.';
  action = 'Verbrauchsstände, Ablesezeiträume und Zuordnung der Zählerdaten durch das zuständige Team überprüfen lassen.';
  reply = `Guten Tag ${ticket.customerName.split(' ')[0]},\n\nvielen Dank für Ihre Nachricht. Wir verstehen, dass die Abweichung in Ihrer Heizkostenabrechnung Fragen aufwirft. Für den Zähler ${device?.deviceId ?? ticket.deviceId} sind ${usage ?? 'keine aktuellen'} kWh erfasst${prior ? ` (Vorjahreszeitraum: ${prior} kWh)` : ''}.\n\nWir veranlassen eine Überprüfung der Verbrauchsdaten, Ablesezeiträume und Zählerzuordnung. Sobald der Abgleich abgeschlossen ist, melden wir uns mit einer Rückmeldung bei Ihnen.\n\nMit freundlichen Grüßen\nIhr Smartrplace Support-Team`;
 } else {
  cause = 'Die Anfrage lässt sich mit den verfügbaren Demo-Daten noch keiner eindeutigen Ursache zuordnen.';
  action = 'Anfrage durch einen Mitarbeiter prüfen und bei Bedarf Geräte-ID oder weitere Details erfragen.';
  reply = `Guten Tag ${ticket.customerName.split(' ')[0]},\n\nvielen Dank für Ihre Nachricht. Wir prüfen Ihr Anliegen und gleichen die verfügbaren Gerätedaten ab. Für eine gezielte Prüfung benötigen wir gegebenenfalls noch weitere Angaben.\n\nUnser Support-Team meldet sich schnellstmöglich bei Ihnen.\n\nMit freundlichen Grüßen\nIhr Smartrplace Support-Team`;
 }
 const confidence = kind === 'battery' ? 98 : kind === 'fault' && device?.errorCode ? 94 : kind === 'fault' ? 82 : kind === 'billing' && device?.meterUsage ? 91 : kind === 'billing' ? 76 : 55;
 return {kind,cause,action,confidence,facts,reply};
}
