import { IncomingMessage, ServerResponse } from 'http';

export function handler(req: IncomingMessage, res: ServerResponse): void {
  console.log('Request:', req);
  console.log('Response:', res);
}
