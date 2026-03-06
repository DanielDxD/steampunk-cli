import { Args, Command } from '@oclif/core'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

export default class MakeService extends Command {
    static args = {
        name: Args.string({ description: 'Name of the service', required: true }),
    }
    static description = 'Create a new service'
    static examples = [
        '<%= config.bin %> <%= command.id %> UserService',
    ]

    async run(): Promise<void> {
        const { args } = await this.parse(MakeService)

        let serviceName = args.name
        if (!serviceName.endsWith('Service')) {
            serviceName += 'Service'
        }

        const servicesDir = join(process.cwd(), 'src', 'services')
        const filePath = join(servicesDir, `${serviceName}.ts`)

        if (!existsSync(servicesDir)) {
            this.log(`Creating directory ${servicesDir}...`)
            mkdirSync(servicesDir, { recursive: true })
        }

        if (existsSync(filePath)) {
            this.error(`Service ${serviceName} already exists at ${filePath}`)
        }

        const template = `import { Injectable } from "@danielgl/steampunk";

@Injectable()
export class ${serviceName} {
}
`

        writeFileSync(filePath, template)
        this.log(`Service ${serviceName} created successfully at ${filePath}`)
    }
}
