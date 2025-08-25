# gRPC Address Book Service

This project is a simple gRPC service for managing an address book of people. It is written in TypeScript and uses the `@grpc/grpc-js` library.

## Proto Definition

The service is defined in `src/a.proto`. It has a `Person` message and an `AddressBookService`.

### Person Message

```proto
message Person {
  string name = 1;
  int32 age = 2;
}
```

### AddressBookService

```proto
service AddressBookService {
  // Add a person to the address book.
  rpc AddPerson(Person) returns (Person);
  
  // Get a person from their name
  rpc GetPersonByName(GetPersonByNameRequest) returns (Person);
  
  //Add persons 
  rpc AddPersons(Persons) returns (Persons);

  //Get all Persons
  rpc GetAllPerson(Empty) returns (Persons);
}
```

## How to Run

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Run the server:**

   ```bash
   npm run start
   ```

The server will start on port `50051`.

## API

### AddPerson

Adds a person to the address book.

**Request:**

```json
{
  "name": "John Doe",
  "age": 30
}
```

**Response:**

```json
{
  "name": "John Doe",
  "age": 30
}
```

### GetPersonByName

Gets a person by name.

**Request:**

```json
{
  "name": "John Doe"
}
```

**Response:**

```json
{
  "name": "John Doe",
  "age": 30
}
```

### AddPersons

Adds multiple persons to the address book.

**Request:**

```json
{
  "persons": [
    {
      "name": "Jane Doe",
      "age": 25
    },
    {
      "name": "Peter Jones",
      "age": 40
    }
  ]
}
```

**Response:**

```json
{
  "persons": [
    {
      "name": "John Doe",
      "age": 30
    },
    {
      "name": "Jane Doe",
      "age": 25
    },
    {
      "name": "Peter Jones",
      "age": 40
    }
  ]
}
```

### GetAllPerson

Gets all persons from the address book.

**Request:**

```json
{}
```

**Response:**

```json
{
  "persons": [
    {
      "name": "John Doe",
      "age": 30
    },
    {
      "name": "Jane Doe",
      "age": 25
    },
    {
      "name": "Peter Jones",
      "age": 40
    }
  ]
}
```

postman output :![postman_output](image.png),
command to generate types automatically:(npm bin)/proto-loader-gen-types \
  --longs=String \
  --enums=String \
  --defaults \
  --oneofs \
  --grpcLib=@grpc/grpc-js \
  --outDir=proto/ \
  proto/*.proto