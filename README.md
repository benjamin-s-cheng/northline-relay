# northline-relay

NestJS relay for the shop desk. Intent, policy, and a short draft live in separate providers so I can swap the classifier without touching the controller.

```
npm install
npm run start:dev
```

```
POST /messages
{"text": "the status page says the api is down"}
```

`npm test` runs the classifier without booting Nest. That command needs Node 22 or newer, because it strips the TypeScript in place. The HTTP app is the same functions behind a controller.

## Framework modules

Nest modules live in `src/desk`. Each resource has a module, controller, in-memory service, and a policy that refuses refund promises and secrets. `DeskModule` is imported by the app module and seeds the stores on boot.
