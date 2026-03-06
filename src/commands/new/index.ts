import { Args, Command } from '@oclif/core'
import { execSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

export default class New extends Command {
    static args = {
        name: Args.string({ description: 'Name of the project', required: true }),
    }
    static description = 'Clone steampunk template and install dependencies'
    static examples = [
        '<%= config.bin %> <%= command.id %> my-new-project',
    ]

    async run(): Promise<void> {
        const { args } = await this.parse(New)
        const projectPath = join(process.cwd(), args.name)

        if (existsSync(projectPath)) {
            this.error(`Directory ${args.name} already exists.`)
        }

        this.log(`Cloning template into ${args.name}...`)
        try {
            execSync(`git clone https://github.com/DanielDxD/steampunk-template ${args.name}`, { stdio: 'inherit' })
            // Remove .git directory after cloning
            const gitPath = join(projectPath, '.git')
            execSync(`rm -rf "${gitPath}"`)
        } catch {
            this.error('Failed to clone repository.')
        }

        this.log('Installing dependencies with Bun...')
        try {
            execSync('bun install', { cwd: projectPath, stdio: 'inherit' })
        } catch {
            this.error('Failed to install dependencies with Bun. Make sure Bun is installed.')
        }

        this.log(`\nSuccessfully created ${args.name}!`)
        this.log(`cd ${args.name} && bun dev`)
    }
}
