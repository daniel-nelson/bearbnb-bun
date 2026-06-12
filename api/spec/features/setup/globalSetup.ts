import '@conf/loadEnv.js'

import { PsychicDevtools } from '@rvoh/psychic/system'

export async function setup() {
  await PsychicDevtools.launchDevServer('clientFspecApp', { port: 3050, cmd: 'bun run client:fspec' })
  await PsychicDevtools.launchDevServer('adminFspecApp', { port: 3051, cmd: 'bun run admin:fspec' })
  await PsychicDevtools.launchDevServer('internalFspecApp', { port: 3052, cmd: 'bun run internal:fspec' })
}

export function teardown() {
  PsychicDevtools.stopDevServer('clientFspecApp')
  PsychicDevtools.stopDevServer('adminFspecApp')
  PsychicDevtools.stopDevServer('internalFspecApp')
}
