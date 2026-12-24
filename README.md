# nirmanic_website

## Project setup
```
npm install
```

### Compiles and hot-reloads for development
```
npm run serve
```

### Compiles and minifies for production
```
npm run build
```

### Lints and fixes files
```
npm run lint
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).

### API configuration

The website reads its public data from `/api/public`. During local development,
requests go directly to `http://127.0.0.1:8000/api`. Set
`VUE_APP_API_BASE_URL` to the Laravel API base URL (including `/api`) when the
API is hosted separately. In production, the default `/api` path uses the same
origin as the website.
