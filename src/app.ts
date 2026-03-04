// src/app.ts
import express, { Request, Response } from 'express';
import { splitAndPrettify, concatParams, isLeapYear, secretHandshake } from './services/logic';
const app = express();

// If your Postgres is on 8000, change this to 3000 or use PORT in .env
const port = 3000;
// Root helper
app.get('/', (_req: Request, res: Response) => {
  res.json({
    message: 'Server running. Try: /split/CentraLogic_Employee, /concat/CentraLogic/Employee, /leap/2000, /handshake/19'
  });
});

/**
 * a) GET -> /split/:text
 * Request:  GET http://localhost:8000/split/CentraLogic_Employee
 * Response: { "revisedString": "CentraLogic Employee" }
 */
// a) /split/:text
app.get(
  '/split/:text',
  (req: Request<{ text: string }>, res: Response) => {
    const input: string = req.params.text; // now typed as string
    return res.json(splitAndPrettify(input));
  }
);

// b1) /concat/:first/:second  (path params)
app.get(
  '/concat/:first/:second',
  (req: Request<{ first: string; second: string }>, res: Response) => {
    const { first, second } = req.params; // both are string now
    return res.json(concatParams(first, second));
  }
);

// b2) /concat?first=...&second=...  (query params)
app.get(
  '/concat',
  (req: Request<{}, {}, {}, { first?: string | string[]; second?: string | string[] }>, res: Response) => {
    // Normalize query values to string
    const firstQ = req.query.first;
    const secondQ = req.query.second;

    const first = Array.isArray(firstQ) ? firstQ[0] : (firstQ ?? '');
    const second = Array.isArray(secondQ) ? secondQ[0] : (secondQ ?? '');

    return res.json(concatParams(first, second));
  }
);

// c) /leap/:year
app.get(
  '/leap/:year',
  (req: Request<{ year: string }>, res: Response) => {
    const year = Number(req.params.year);
    if (Number.isNaN(year)) {
      return res.status(400).json({ error: 'Year must be a number' });
    }
    return res.json(isLeapYear(year));
  }
);

// d) /handshake/:code
app.get(
  '/handshake/:code',
  (req: Request<{ code: string }>, res: Response) => {
    const code = Number(req.params.code);
    if (Number.isNaN(code)) {
      return res.status(400).json({ error: 'Code must be a number' });
    }
    return res.json(secretHandshake(code));
  }
);


/**
 * (From notes) generic route with :datatype
 * Keep this LAST so it doesn't catch the more specific routes above
 */
app.get('/:datatype', (req: Request, res: Response) => {
  const variable: any = req.params.datatype;
  res.json({
    message: variable,
    source: typeof variable
  });
});

app.listen(port, () => {
  console.log(`Hii we are comfortable in NodeJS`);
  console.log(`Listening on http://localhost:${port}`);
});
