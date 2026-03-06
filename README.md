@danielgl/steampunk-cli
=================

The Steampunk ultimate CLI


[![oclif](https://img.shields.io/badge/cli-oclif-brightgreen.svg)](https://oclif.io)
[![Version](https://img.shields.io/npm/v/@danielgl/steampunk-cli.svg)](https://npmjs.org/package/@danielgl/steampunk-cli)
[![Downloads/week](https://img.shields.io/npm/dw/@danielgl/steampunk-cli.svg)](https://npmjs.org/package/@danielgl/steampunk-cli)


<!-- toc -->
* [Usage](#usage)
* [Commands](#commands)
<!-- tocstop -->
# Usage
<!-- usage -->
```sh-session
$ npm install -g @danielgl/steampunk-cli
$ stk COMMAND
running command...
$ stk (--version)
@danielgl/steampunk-cli/1.0.0 darwin-arm64 node-v22.22.0
$ stk --help [COMMAND]
USAGE
  $ stk COMMAND
...
```
<!-- usagestop -->
# Commands
<!-- commands -->
* [`stk help [COMMAND]`](#stk-help-command)
* [`stk make controller NAME`](#stk-make-controller-name)
* [`stk make service NAME`](#stk-make-service-name)
* [`stk make test NAME`](#stk-make-test-name)
* [`stk new NAME`](#stk-new-name)
* [`stk plugins`](#stk-plugins)
* [`stk plugins add PLUGIN`](#stk-plugins-add-plugin)
* [`stk plugins:inspect PLUGIN...`](#stk-pluginsinspect-plugin)
* [`stk plugins install PLUGIN`](#stk-plugins-install-plugin)
* [`stk plugins link PATH`](#stk-plugins-link-path)
* [`stk plugins remove [PLUGIN]`](#stk-plugins-remove-plugin)
* [`stk plugins reset`](#stk-plugins-reset)
* [`stk plugins uninstall [PLUGIN]`](#stk-plugins-uninstall-plugin)
* [`stk plugins unlink [PLUGIN]`](#stk-plugins-unlink-plugin)
* [`stk plugins update`](#stk-plugins-update)

## `stk help [COMMAND]`

Display help for stk.

```
USAGE
  $ stk help [COMMAND...] [-n]

ARGUMENTS
  [COMMAND...]  Command to show help for.

FLAGS
  -n, --nested-commands  Include all nested commands in the output.

DESCRIPTION
  Display help for stk.
```

_See code: [@oclif/plugin-help](https://github.com/oclif/plugin-help/blob/v6.2.37/src/commands/help.ts)_

## `stk make controller NAME`

Create a new controller

```
USAGE
  $ stk make controller NAME [-r <value>]

ARGUMENTS
  NAME  Name of the controller

FLAGS
  -r, --route=<value>  Route for the controller

DESCRIPTION
  Create a new controller

EXAMPLES
  $ stk make controller UserController

  $ stk make controller UserController --route "/users"
```

_See code: [src/commands/make/controller.ts](https://github.com/DanielDxD/steampunk-cli/steampunk-cli/blob/v1.0.0/src/commands/make/controller.ts)_

## `stk make service NAME`

Create a new service

```
USAGE
  $ stk make service NAME

ARGUMENTS
  NAME  Name of the service

DESCRIPTION
  Create a new service

EXAMPLES
  $ stk make service UserService
```

_See code: [src/commands/make/service.ts](https://github.com/DanielDxD/steampunk-cli/steampunk-cli/blob/v1.0.0/src/commands/make/service.ts)_

## `stk make test NAME`

Create a new test for a controller

```
USAGE
  $ stk make test NAME

ARGUMENTS
  NAME  Name of the controller (e.g. Home)

DESCRIPTION
  Create a new test for a controller

EXAMPLES
  $ stk make test User
```

_See code: [src/commands/make/test.ts](https://github.com/DanielDxD/steampunk-cli/steampunk-cli/blob/v1.0.0/src/commands/make/test.ts)_

## `stk new NAME`

Clone steampunk template and install dependencies

```
USAGE
  $ stk new NAME

ARGUMENTS
  NAME  Name of the project

DESCRIPTION
  Clone steampunk template and install dependencies

EXAMPLES
  $ stk new my-new-project
```

_See code: [src/commands/new/index.ts](https://github.com/DanielDxD/steampunk-cli/steampunk-cli/blob/v1.0.0/src/commands/new/index.ts)_

## `stk plugins`

List installed plugins.

```
USAGE
  $ stk plugins [--json] [--core]

FLAGS
  --core  Show core plugins.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  List installed plugins.

EXAMPLES
  $ stk plugins
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.58/src/commands/plugins/index.ts)_

## `stk plugins add PLUGIN`

Installs a plugin into stk.

```
USAGE
  $ stk plugins add PLUGIN... [--json] [-f] [-h] [-s | -v]

ARGUMENTS
  PLUGIN...  Plugin to install.

FLAGS
  -f, --force    Force npm to fetch remote resources even if a local copy exists on disk.
  -h, --help     Show CLI help.
  -s, --silent   Silences npm output.
  -v, --verbose  Show verbose npm output.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Installs a plugin into stk.

  Uses npm to install plugins.

  Installation of a user-installed plugin will override a core plugin.

  Use the STK_NPM_LOG_LEVEL environment variable to set the npm loglevel.
  Use the STK_NPM_REGISTRY environment variable to set the npm registry.

ALIASES
  $ stk plugins add

EXAMPLES
  Install a plugin from npm registry.

    $ stk plugins add myplugin

  Install a plugin from a github url.

    $ stk plugins add https://github.com/someuser/someplugin

  Install a plugin from a github slug.

    $ stk plugins add someuser/someplugin
```

## `stk plugins:inspect PLUGIN...`

Displays installation properties of a plugin.

```
USAGE
  $ stk plugins inspect PLUGIN...

ARGUMENTS
  PLUGIN...  [default: .] Plugin to inspect.

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Displays installation properties of a plugin.

EXAMPLES
  $ stk plugins inspect myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.58/src/commands/plugins/inspect.ts)_

## `stk plugins install PLUGIN`

Installs a plugin into stk.

```
USAGE
  $ stk plugins install PLUGIN... [--json] [-f] [-h] [-s | -v]

ARGUMENTS
  PLUGIN...  Plugin to install.

FLAGS
  -f, --force    Force npm to fetch remote resources even if a local copy exists on disk.
  -h, --help     Show CLI help.
  -s, --silent   Silences npm output.
  -v, --verbose  Show verbose npm output.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Installs a plugin into stk.

  Uses npm to install plugins.

  Installation of a user-installed plugin will override a core plugin.

  Use the STK_NPM_LOG_LEVEL environment variable to set the npm loglevel.
  Use the STK_NPM_REGISTRY environment variable to set the npm registry.

ALIASES
  $ stk plugins add

EXAMPLES
  Install a plugin from npm registry.

    $ stk plugins install myplugin

  Install a plugin from a github url.

    $ stk plugins install https://github.com/someuser/someplugin

  Install a plugin from a github slug.

    $ stk plugins install someuser/someplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.58/src/commands/plugins/install.ts)_

## `stk plugins link PATH`

Links a plugin into the CLI for development.

```
USAGE
  $ stk plugins link PATH [-h] [--install] [-v]

ARGUMENTS
  PATH  [default: .] path to plugin

FLAGS
  -h, --help          Show CLI help.
  -v, --verbose
      --[no-]install  Install dependencies after linking the plugin.

DESCRIPTION
  Links a plugin into the CLI for development.

  Installation of a linked plugin will override a user-installed or core plugin.

  e.g. If you have a user-installed or core plugin that has a 'hello' command, installing a linked plugin with a 'hello'
  command will override the user-installed or core plugin implementation. This is useful for development work.


EXAMPLES
  $ stk plugins link myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.58/src/commands/plugins/link.ts)_

## `stk plugins remove [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ stk plugins remove [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ stk plugins unlink
  $ stk plugins remove

EXAMPLES
  $ stk plugins remove myplugin
```

## `stk plugins reset`

Remove all user-installed and linked plugins.

```
USAGE
  $ stk plugins reset [--hard] [--reinstall]

FLAGS
  --hard       Delete node_modules and package manager related files in addition to uninstalling plugins.
  --reinstall  Reinstall all plugins after uninstalling.
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.58/src/commands/plugins/reset.ts)_

## `stk plugins uninstall [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ stk plugins uninstall [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ stk plugins unlink
  $ stk plugins remove

EXAMPLES
  $ stk plugins uninstall myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.58/src/commands/plugins/uninstall.ts)_

## `stk plugins unlink [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ stk plugins unlink [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ stk plugins unlink
  $ stk plugins remove

EXAMPLES
  $ stk plugins unlink myplugin
```

## `stk plugins update`

Update installed plugins.

```
USAGE
  $ stk plugins update [-h] [-v]

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Update installed plugins.
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.58/src/commands/plugins/update.ts)_
<!-- commandsstop -->
