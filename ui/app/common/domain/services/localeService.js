'use strict';

angular.module('bahmni.common.domain')
    .service('localeService', ['$http', function ($http) {
        this.allowedLocalesList = function () {
            return Bahmni.Common.Util.AppSetting.get($http, 'locale.allowed.list', 'commons', {
                cache: false
            });
        };

        this.defaultLocale = function () {
            return Bahmni.Common.Util.AppSetting.get($http, 'default_locale', 'commons');
        };
    }]);
