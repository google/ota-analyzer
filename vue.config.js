/**
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

module.exports = {
  // link assets in relative path to ease deployment on various platforms
  publicPath: '',

  transpileDependencies: ['vuetify'],

  configureWebpack: {
    resolve: {
      alias: {
        // Since 7.6, protobufjs bundles long.js when it can, which makes 64-bit
        // fields decode to Long objects. The analysis code does plain arithmetic
        // on them, so leave long.js out and keep them as numbers, as before.
        long: false
      }
    }
  }
}
