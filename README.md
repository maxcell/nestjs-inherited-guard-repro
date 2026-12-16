# NestJS: no span for a guard that overrides its parent's method

`ChildGuard` extends `BaseGuard` and overrides `canActivate`. Both have `@Injectable()`, but `@sentry/nestjs` creates no span for `ChildGuard`.

```bash
npm install
npm start
```

The app requests each route once and prints every span the SDK creates. `StandaloneGuard` and `BaseGuard` show up for their routes, but `ChildGuard` is missing from `GET /child`.

To see the spans in Sentry, set `SENTRY_DSN` when you run it.
