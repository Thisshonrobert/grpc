import path from 'path';
import * as grpc from '@grpc/grpc-js';

import * as protoLoader from '@grpc/proto-loader';

import { Status } from '@grpc/grpc-js/build/src/constants';
import type { ProtoGrpcType } from './proto/a';
import type { AddressBookServiceHandlers } from './proto/AddressBookService';
import type { Person } from './proto/Person';

const packageDefinition = protoLoader.loadSync(path.join(__dirname, '../src/a.proto'));

const personProto = (grpc.loadPackageDefinition(packageDefinition) as unknown) as ProtoGrpcType;

const PERSONS:Person[] = [
    
];

const handler: AddressBookServiceHandlers =  {
  AddPerson: (call, callback) => {
    let person = {
      name: call.request.name,
      age: call.request.age
    }
    PERSONS.push(person);
    callback(null, person)
  },
  GetPersonByName: (call, callback) => {
    let person = PERSONS.find(x => x.name === call.request.name);
    if (person) {
      callback(null, person)
    } else {
      callback({
        code: Status.NOT_FOUND,
        details: "not found"
      }, null);
    }
  },
  AddPersons:(call,callback)=>{
    let persons = call.request.persons;
    persons.forEach((person)=>{
        PERSONS.push(person);
    })
    callback(null,{persons:PERSONS});
  },
  GetAllPerson:(call,callback)=>{
        callback(null,{persons:PERSONS});   
    }
}
    


const server = new grpc.Server();

server.addService((personProto.AddressBookService).service, handler);
server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), () => {
    server.start();
});