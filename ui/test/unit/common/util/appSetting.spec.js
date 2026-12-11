'use strict';

describe('AppSetting', function () {

    var appSetting;
    var _$http;

    beforeEach(function () {
        module(function ($provide) {
            _$http = jasmine.createSpyObj('$http', ['get']);
            $provide.value('$http', _$http);
        });

        inject(function () {
            appSetting = Bahmni.Common.Util.AppSetting;
        });
    });

    it('should request the module-scoped settings endpoint', function (done) {
        _$http.get.and.callFake(function () {
            return specUtil.respondWith({data: []});
        });

        appSetting.get(_$http, 'mrs.genders', 'commons').then(function () {
            expect(_$http.get.calls.mostRecent().args[0]).toEqual(Bahmni.Common.Constants.appSettingsUrl);
            expect(_$http.get.calls.mostRecent().args[1].params.module).toEqual('commons');
            done();
        });
    });

    it('should resolve with the value for the requested property', function (done) {
        _$http.get.and.callFake(function () {
            return specUtil.respondWith({data: [
                {property: 'mrs.genders', value: 'M,F'},
                {property: 'locale.allowed.list', value: 'en,fr'}
            ]});
        });

        appSetting.get(_$http, 'mrs.genders', 'commons').then(function (response) {
            expect(response.data).toEqual('M,F');
            done();
        });
    });

    it('should parse JSON-looking values by default', function (done) {
        _$http.get.and.callFake(function () {
            return specUtil.respondWith({data: [
                {property: 'bahmni.relationshipTypeMap', value: '{"patient":["spouse"]}'}
            ]});
        });

        appSetting.get(_$http, 'bahmni.relationshipTypeMap', 'core').then(function (response) {
            expect(response.data).toEqual({patient: ['spouse']});
            done();
        });
    });

    it('should leave JSON-looking values untouched when parseJson is false', function (done) {
        _$http.get.and.callFake(function () {
            return specUtil.respondWith({data: [
                {property: 'bahmni.relationshipTypeMap', value: '{"patient":["spouse"]}'}
            ]});
        });

        appSetting.get(_$http, 'bahmni.relationshipTypeMap', 'core', {parseJson: false}).then(function (response) {
            expect(response.data).toEqual('{"patient":["spouse"]}');
            done();
        });
    });

    it('should resolve with undefined when the property is not declared', function (done) {
        _$http.get.and.callFake(function () {
            return specUtil.respondWith({data: []});
        });

        appSetting.get(_$http, 'not.declared', 'commons').then(function (response) {
            expect(response.data).toBeUndefined();
            done();
        });
    });
});
