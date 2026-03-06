import { Args, Command } from '@oclif/core'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

export default class MakeTest extends Command {
    static args = {
        name: Args.string({ description: 'Name of the controller (e.g. Home)', required: true }),
    }
    static description = 'Create a new test for a controller'
    static examples = [
        '<%= config.bin %> <%= command.id %> User',
    ]

    async run(): Promise<void> {
        const { args } = await this.parse(MakeTest)

        let baseName = args.name
        let type: "" | 'controller' | 'service' = ''
        if (baseName.endsWith('Controller')) {
            baseName = baseName.replace('Controller', '')
            type = 'controller'
        } else if (baseName.endsWith('Service')) {
            type = 'service'
        } else {
            type = ''
        }

        const testFile = `${baseName}${type === '' ? '' : "." + type}.test.ts`
        const testsDir = join(process.cwd(), 'tests')
        const filePath = join(testsDir, testFile)

        if (!existsSync(testsDir)) {
            this.log(`Creating directory ${testsDir}...`)
            mkdirSync(testsDir, { recursive: true })
        }

        if (existsSync(filePath)) {
            this.error(`Test ${testFile} already exists at ${filePath}`)
        }

        const template = `import { describe, expect, mock, test } from "bun:test";

describe("[Controller]", () => {
    
});
`

        writeFileSync(filePath, template)
        this.log(`Test ${testFile} created successfully at ${filePath}`)
    }
}
