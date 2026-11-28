export type IssueKind = 'battery' | 'fault' | 'billing' | 'unknown';
export type TicketStatus = 'Neu' | 'Analysiert' | 'Freigegeben' | 'Erledigt';
export interface Location { id: string; name: string; address: string }
export interface Device { deviceId: string; deviceType: string; room: string; batteryLevel: number; temperature: number; targetTemperature: number; status: 'online' | 'warning' | 'offline'; errorCode: string | null; property: string; locationId: string; customerEmail: string; meterUsage?: number; previousUsage?: number }
export interface Ticket { id: string; customerName: string; email: string; subject: string; message: string; property: string; locationId: string; deviceId: string; receivedAt: string; status: TicketStatus; }
export interface Analysis { kind: IssueKind; cause: string; action: string; confidence: number; facts: string[]; reply: string; }
export const locations: Location[] = [
 {id:'mitte',name:'Berlin Mitte',address:'Lindenstraße 12, 10115 Berlin'},
 {id:'kollwitz',name:'Kollwitzkiez',address:'Kastanienallee 7, 10435 Berlin'},
 {id:'prenzlauer',name:'Prenzlauer Berg',address:'Prenzlauer Allee 41, 10405 Berlin'},
];
export const initialDevices: Device[] = [
 { deviceId:'HZ-1024',deviceType:'Heizkörperthermostat',room:'Wohnzimmer',batteryLevel:5,temperature:18,targetTemperature:22,status:'warning',errorCode:'LOW_BATTERY',property:locations[0].address,locationId:locations[0].id,customerEmail:'maria.schneider@example.de' },
 { deviceId:'HZ-2088',deviceType:'Heizkörperthermostat',room:'Schlafzimmer',batteryLevel:82,temperature:17,targetTemperature:21,status:'offline',errorCode:'VALVE_COMMUNICATION_ERROR',property:locations[1].address,locationId:locations[1].id,customerEmail:'thomas.weber@example.de' },
 { deviceId:'WM-3310',deviceType:'Wärmemengenzähler',room:'Gesamte Wohnung',batteryLevel:96,temperature:21,targetTemperature:21,status:'online',errorCode:null,property:locations[2].address,locationId:locations[2].id,customerEmail:'anna.fischer@example.de',meterUsage:1840,previousUsage:1260 },
 { deviceId:'HZ-4451',deviceType:'Heizkörperthermostat',room:'Küche',batteryLevel:63,temperature:20,targetTemperature:20,status:'online',errorCode:null,property:locations[0].address,locationId:locations[0].id,customerEmail:'maria.schneider@example.de' },
];
export const initialTickets: Ticket[] = [
 {id:'SR-2048',customerName:'Maria Schneider',email:'maria.schneider@example.de',subject:'Heizung im Wohnzimmer wird nicht warm',message:'Guten Tag, seit gestern bleibt der Heizkörper im Wohnzimmer kalt, obwohl ich das Thermostat auf 22 Grad gestellt habe. Können Sie mir weiterhelfen?',property:initialDevices[0].property,locationId:initialDevices[0].locationId,deviceId:'HZ-1024',receivedAt:'Heute, 09:42',status:'Neu'},
 {id:'SR-2047',customerName:'Thomas Weber',email:'thomas.weber@example.de',subject:'Heizkörper im Schlafzimmer ohne Funktion',message:'Hallo, das Thermostat zeigt noch 21 Grad als Solltemperatur, aber der Heizkörper bleibt kalt. Die Batterien habe ich erst vor kurzem gewechselt. Bitte prüfen Sie das Gerät.',property:initialDevices[1].property,locationId:initialDevices[1].locationId,deviceId:'HZ-2088',receivedAt:'Heute, 08:17',status:'Analysiert'},
 {id:'SR-2046',customerName:'Anna Fischer',email:'anna.fischer@example.de',subject:'Frage zur hohen Heizkostenabrechnung',message:'Guten Tag, meine aktuelle Heizkostenabrechnung ist deutlich höher als im letzten Jahr. Könnten Sie bitte prüfen, ob meine Verbrauchswerte korrekt erfasst wurden?',property:initialDevices[2].property,locationId:initialDevices[2].locationId,deviceId:'WM-3310',receivedAt:'Gestern, 16:28',status:'Freigegeben'},
 {id:'SR-2045',customerName:'Maria Schneider',email:'maria.schneider@example.de',subject:'Thermostat in der Küche',message:'Das Küchenthermostat funktioniert seit dem Batteriewechsel wieder einwandfrei. Danke!',property:initialDevices[3].property,locationId:initialDevices[3].locationId,deviceId:'HZ-4451',receivedAt:'Gestern, 14:06',status:'Erledigt'},
];
