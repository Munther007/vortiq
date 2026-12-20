import raw from '../../latest.json?raw';
/** Published unchanged at /vortiq/latest.json: installed apps read it to find updates. */
export const GET = () => new Response(raw, { headers: { 'content-type': 'application/json' } });
