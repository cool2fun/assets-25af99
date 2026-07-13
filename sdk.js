(function() {
    const mockPlayer = {
        getMode: function() { return 'lite'; },
        getName: function() { return 'Player'; },
        getPhoto: function() { return ''; },
        getUniqueID: function() { return '123456'; },
        setData: function() { return Promise.resolve(); },
        getData: function() { return Promise.resolve({}); },
        getStats: function() { return Promise.resolve({}); },
        setStats: function() { return Promise.resolve(); },
        isAuthorized: function() { return false; },
        getPayingStatus: function() { return 'unknown'; }
    };

    const mockYsdk = {
        onEvent: function() {},
        on: function() {},
        serverTime: function() { return Date.now(); },
        isAvailableMethod: function() { return Promise.resolve(true); },
        getFlags: function() { return Promise.resolve({}); },
        dispatchEvent: function() {},
        openAuthDialog: function() { return Promise.resolve(); },
        getPlayer: function() { return Promise.resolve(mockPlayer); },
        environment: {
            app: { id: "mock-app" },
            browser: { lang: "en" },
            i18n: { tld: "com", lang: "en" },
            payload: ""
        },
        deviceInfo: {
            isMobile: function() { return false; },
            isTablet: function() { return false; },
            isDesktop: function() { return true; },
            isTV: function() { return false; },
            type: "desktop"
        },
        adv: {
            showFullscreenAdv: function(opts) {
                if (opts && opts.callbacks) {
                    if (opts.callbacks.onOpen) opts.callbacks.onOpen();
                    setTimeout(function() {
                        if (opts.callbacks.onClose) opts.callbacks.onClose(true);
                    }, 100);
                }
            },
            showRewardedVideo: function(opts) {
                if (opts && opts.callbacks) {
                    if (opts.callbacks.onOpen) opts.callbacks.onOpen();
                    if (opts.callbacks.onRewarded) opts.callbacks.onRewarded();
                    setTimeout(function() {
                        if (opts.callbacks.onClose) opts.callbacks.onClose();
                    }, 100);
                }
            },
            showBannerAdv: function() { return Promise.resolve(); },
            hideBannerAdv: function() { return Promise.resolve(); },
            getBannerAdvStatus: function() {
                return Promise.resolve({ stickyAdvIsShowing: false, reason: '' });
            }
        },
        features: {
            LoadingAPI: { ready: function() {} },
            GameplayAPI: { start: function() {}, stop: function() {} },
            GamesAPI: { getAllGames: function() { return Promise.resolve([]); } },
            PluginEngineDataReporterAPI: { report: function() {} }
        },
        feedback: {
            canReview: function() { return Promise.resolve({ value: true }); },
            requestReview: function() { return Promise.resolve({ feedbackSent: true }); }
        },
        shortcut: {
            canShowPrompt: function() { return Promise.resolve({ canShow: true }); },
            showPrompt: function() { return Promise.resolve({ outcome: 'accepted' }); }
        },
        getLeaderboards: function() {
            return Promise.resolve({
                setLeaderboardScore: function() { return Promise.resolve(); },
                getLeaderboardEntries: function() { return Promise.resolve({ entries: [] }); },
                getLeaderboardPlayerEntry: function() { return Promise.resolve({ score: 0 }); }
            });
        },
        getPayments: function() {
            return Promise.resolve({
                purchase: function() { return Promise.resolve(); },
                getPurchases: function() { return Promise.resolve([]); },
                getCatalog: function() { return Promise.resolve([]); }
            });
        },
        clipboard: { writeText: function() { return Promise.resolve(); } },
        EVENTS: { HISTORY_BACK: 'HISTORY_BACK' }
    };

    window.YaGames = {
        init: function() { return Promise.resolve(mockYsdk); }
    };
})();
