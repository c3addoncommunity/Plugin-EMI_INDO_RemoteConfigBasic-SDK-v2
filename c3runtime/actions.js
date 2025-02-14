"use strict";
{
    globalThis.C3.Plugins.EMI_INDO_RemoteConfigBasic.Acts = {
        async GetString(hour, key)
        {
            if (typeof firebase == 'undefined')
            {
                return;
            }
            
            const self = this;

            var Hours = 0;

            const Milliseconds = 3600000;

            Hours = hour * Milliseconds;

            const remoteConfig = await firebase.remoteConfig();


            remoteConfig.settings.minimumFetchIntervalMillis = Hours;

            if (key != "")
            {
                remoteConfig.fetchAndActivate()
                    .then(() => {
                    const val = remoteConfig.getValue(key).asString();
                    self.responseValue = val;
                    self._trigger(self.CallBack.OnGetString);
                }).
                catch ((err) => {
                    self.errorMsg = (err)
                    self._trigger(self.CallBack.OnError);
                });

            }


        }
    };
}