# WEEK4

A Node.js and Mongoose exercise that connects to MongoDB and inserts a sample person document.

## Run locally

1. Install dependencies with `npm install`.
2. Set `MONGO_URI` to your own MongoDB connection string in your local environment. Do not add credentials to this repository.
3. Run `node index.js`.

On macOS or Linux, you can enter the URI without putting it in your shell history:

```sh
read -s MONGO_URI
export MONGO_URI
node index.js
```

The script will stop with a clear error if `MONGO_URI` is missing.
