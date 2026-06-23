# Product Catalog API - Cursor Based Pagination
https://cursor-pagination-production.up.railway.app/

A scalable Product Catalog API built with Node.js, Express, MongoDB, and Mongoose that demonstrates efficient cursor-based pagination on a large dataset of 200,000 products.

## Problem Statement

Traditional offset pagination (`skip` and `limit`) can produce duplicate or missing records when new products are inserted while a user is browsing.

This project solves that issue using cursor-based pagination with a composite cursor built from:

* `updatedAt`
* `_id`

This ensures stable pagination even when the dataset changes.

---

## Features

* Cursor-based pagination
* Category filtering
* Stable sorting using `updatedAt` and `_id`
* Compound indexing for fast queries
* Large dataset simulation (200,000 products)
* `hasNextPage` support
* `nextCursor` generation
* Input validation
* Error handling for invalid cursors

---

## Tech Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* Faker.js

---

## Database Schema

```js
{
  name: String,
  category: String,
  price: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Compound Index

```js
{
  category: 1,
  updatedAt: -1,
  _id: -1
}
```

The index matches the filtering and sorting pattern used by the API.

---

## API Endpoints

### Get Products

```http
GET /
```

### Query Parameters

| Parameter | Description                        |
| --------- | ---------------------------------- |
| limit     | Number of products to return       |
| category  | Filter products by category        |
| cursor    | Cursor returned from previous page |

### Examples

Get first page:

```http
GET /?limit=20
```

Filter by category:

```http
GET /?category=Furniture&limit=20
```

Get next page:

```http
GET /?limit=20&cursor=<cursor>
```

Category + cursor:

```http
GET /?category=Furniture&limit=20&cursor=<cursor>
```

---

## Sample Response

```json
{
  "products": [...],
  "hasNextPage": true,
  "nextCursor": "eyJ1cGRhdGVkQXQiOi..."
}
```

---

## Cursor Pagination Strategy

Products are sorted by:

```js
{
  updatedAt: -1,
  _id: -1
}
```

The cursor stores:

```js
{
  updatedAt,
  _id
}
```

When requesting the next page:

```js
{
  $or: [
    {
      updatedAt: {
        $lt: cursor.updatedAt
      }
    },
    {
      updatedAt: cursor.updatedAt,
      _id: {
        $lt: cursor._id
      }
    }
  ]
}
```

This prevents duplicate and missing records.

---

## Dataset Generation

A seed script generates 200,000 products using Faker.js.

Run:

```bash
npm run seed
```

Products are inserted in batches using `insertMany()` for improved performance.

---


## Why Cursor Pagination Instead of Skip/Limit?

Offset pagination:

```js
skip(page * limit)
```

can produce duplicates or missing records when new products are added between requests.

Cursor pagination continues from the last seen `(updatedAt, _id)` pair, ensuring consistent results regardless of data changes.

---

## Future Improvements

* Redis caching
* Search functionality
* Authentication
* API rate limiting
* Load testing

---

## Author

Uduthala Ashwit
