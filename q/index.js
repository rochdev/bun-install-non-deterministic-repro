'use strict'

const requirePackageJson = require('/Users/rochdevost/go/src/github.com/DataDog/dd-trace-js/packages/dd-trace/src/require-package-json.js')

module.exports = {
  /**
   * Load the module.
   *
   * @param {string} [id] The name/id of the module to get.
   * @returns {import('q') | never} The module.
   */
  get (id) { return require(id || 'q') },
  /**
   * Resolve the path for a module id.
   *
   * @param {string} [id] The module id to resolve.
   * @returns {string | never} The resolved path.
   */
  getPath (id) { return require.resolve(id || 'q') },
  /**
   * Resolve the package.json path for a module id.
   *
   * @param {string} [id] The module id to resolve.
   * @returns {string | never} The resolved package.json path.
   */
  pkgJsonPath (id) { return require.resolve((id || 'q') + '/package.json') },
  /**
   * Resolve the package's version for a module id.
   *
   * @returns {string | never} The resolved package's version.
   */
  version () { return requirePackageJson('q', /** @type {import('module').Module} */ (module)).version }
}
