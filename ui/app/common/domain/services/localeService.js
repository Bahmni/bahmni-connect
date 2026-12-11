'use strict';

angular.module('bahmni.common.domain')
    .service('localeService', ['$http', function ($http) {
        this.allowedLocalesList = function () {
            return Bahmni.Common.Util.AppSetting.get($http, 'locale.allowed.list', 'commons', {
                cache: false,
                headers: {
                    Accept: 'text/plain'
                }
            });
        };

        this.defaultLocale = function () {
            return Bahmni.Common.Util.AppSetting.get($http, 'default_locale', 'commons', {
                headers: {
                    Accept: 'text/plain'
                }
            });
        };
    }]);
