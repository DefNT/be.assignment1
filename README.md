# Assignment 1 - Songs API

- **Name:** Zhortbas Turlykhan
- **Group:** SE-2530
- **Variant:** 7
- **Resource:** Songs

## Description

This project is a REST API for managing a collection of songs. It is built using Node.js and its built-in HTTP module

The API supports creating, retrieving, updating, partially updating, deleting, and filtering songs. Song information is stored in a JSON file

## Technologies

- Node.js
- JavaScript (CommonJS)
- Built-in HTTP module
- File System module (`fs/promises`)
- JSON for data storage
- Postman for API testing

## Project Structure

```text
be.assignment1/
├── data/
│   └── songs.json
├── postman/
│   ├── collections/
│   │   └── a1songapi/
│   └── globals/
├── src/
│   ├── handlers.js
│   ├── router.js
│   ├── server.js
│   ├── storage.js
│   ├── utils.js
│   └── validate.js
├── .postman/
│   └── resources.yaml
├── .gitignore
├── package.json
└── README.md
```

## Installation and Running

### Requirements

- Node.js
- npm (included with Node.js)

### Start the server

1. Clone or download the repository
2. Open the project folder in a terminal
3. Run:

```bash
npm start
```

The server starts at:

```text
http://localhost:3000
```

You should see:

```text
Server is running on http://localhost:3000
```

## API Endpoints

The API provides the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get API information |
| GET | `/api/songs` | Get all songs |
| GET | `/api/songs/:id` | Get a song by ID |
| POST | `/api/songs` | Create a new song |
| PUT | `/api/songs/:id` | Replace an existing song |
| PATCH | `/api/songs/:id` | Partially update a song |
| DELETE | `/api/songs/:id` | Delete a song |

### Artist Filtering

Songs can be filtered by artist using the `artist` query parameter

Example:

```http
GET /api/songs?artist=Queen
```

Artist filtering is case-insensitive

## Song Data Structure

Each song contains the following fields:

| Field | Type | Description |
|---|---|---|
| `id` | String | Unique song identifier |
| `title` | String | Song title |
| `artist` | String | Artist name |
| `genre` | String | Music genre |
| `durationSec` | Number | Song duration in seconds |
| `createdAt` | String | Creation timestamp |
| `updatedAt` | String | Last update timestamp |

### Example JSON

```json
{
  "title": "In the End",
  "artist": "Linkin Park",
  "genre": "Rock",
  "durationSec": 216
}
```

When a song is created, the server automatically generates its ID and timestamps

## HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Song successfully created |
| 204 | Song successfully deleted |
| 400 | Invalid request or validation error |
| 404 | Song or route not found |
| 405 | HTTP method not allowed |
| 500 | Internal server error |

## Validation

The API validates song information before creating or updating records

- Title is required and must be a string
- Artist is required and must be a string
- Genre is required and must be a string
- Duration is required and must be a positive integer

For PATCH requests, only the fields being updated are required

Invalid JSON and invalid song data return an error response

## Data Storage

Song records are stored in:

```text
data/songs.json
```

The application uses Node.js `fs/promises` to read and write the JSON file asynchronously

Changes made through POST, PUT, PATCH, and DELETE are saved to the file, so they remain after the server is restarted

## Testing

The project includes a Postman collection located at:

```text
postman/collections/a1songapi/
```

The collection contains requests for:

- Retrieving API information
- Retrieving all songs and individual songs
- Creating, replacing, partially updating, and deleting songs
- Filtering songs by artist
- Testing lowercase artist filtering
- Testing an unknown artist
- Testing invalid JSON
- Testing invalid song duration
- Testing missing song fields
- Testing a song that does not exist
- Testing an unknown route
- Testing an unsupported HTTP method
