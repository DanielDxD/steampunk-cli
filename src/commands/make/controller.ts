import { Args, Command, Flags } from '@oclif/core'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

export default class MakeController extends Command {
    static args = {
        name: Args.string({ description: 'Name of the controller', required: true }),
    }
    static description = 'Create a new controller'
    static examples = [
        '<%= config.bin %> <%= command.id %> UserController',
        '<%= config.bin %> <%= command.id %> UserController --route "/users"',
    ]
    static flags = {
        route: Flags.string({ char: 'r', description: 'Route for the controller' }),
    }

    async run(): Promise<void> {
        const { args, flags } = await this.parse(MakeController)

        let controllerName = args.name
        if (!controllerName.endsWith('Controller')) {
            controllerName += 'Controller'
        }

        const controllersDir = join(process.cwd(), 'src', 'controllers')
        const filePath = join(controllersDir, `${controllerName}.ts`)

        if (!existsSync(controllersDir)) {
            this.log(`Creating directory ${controllersDir}...`)
            mkdirSync(controllersDir, { recursive: true })
        }

        if (existsSync(filePath)) {
            this.error(`Controller ${controllerName} already exists at ${filePath}`)
        }

        const routeParam = flags.route ? `"${flags.route}"` : ''

        const template = `import { ApiController, Controller, Get, HttpResult } from "@danielgl/steampunk";

@ApiController(${routeParam})
export class ${controllerName} extends Controller {

    public constructor() {
        super();
    }
}
`

        writeFileSync(filePath, template)
        this.log(`Controller ${controllerName} created successfully at ${filePath}`)
    }
}
