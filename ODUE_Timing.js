/*:
 * @plugindesc (ver1.0) Accurate time synchronization plugin for RPG Maker MZ.
 * @author ODUE
 * @url https://github.com/00due/accurate-timing-MZ
 * @target MZ
 * 
 * @help
 * ============================================================================
 * ODUE_Timing - Accurate Synchronization Plugin
 * ============================================================================
 * This plugin provides tools for exact timing in RPG Maker MZ, bypassing the 
 * default frame-based waiting system. It also allows you to use audio 
 * timestamps to trigger events, delivering (almost) perfect sync for rhythm
 * elements, cutscenes, or battle effects.
 * 
 * ----------------------------------------------------------------------------
 * Feature 1: Precise Wait Command
 * ----------------------------------------------------------------------------
 * Instead of waiting by frames (e.g., 60 frames), use the "wait" command 
 * to wait exact milliseconds (e.g., 1000 ms = 1 second).
 * 
 * Tick Compensation: By default, the plugin will subtract 8ms (half a frame)
 * to compensate for MZ's internal processing delays. For most projects, leaving
 * this ON guarantees perfect real-world tempo syncing despite engine lag.
 * 
 * ----------------------------------------------------------------------------
 * Feature 2: Audio Time Cues
 * ----------------------------------------------------------------------------
 * Trigger events using exact seconds of a BGM/BGS track. With switches, you
 * can create parallel (common) events to run full events when the music hits
 * the timestamp.
 * 
 * [Getting Audio Timestamps]
 * Use software like Audacity to load your music and find the timeline
 * point you want (e.g., 12.350 seconds for a beat drop). Put that number in
 * the timestamp parameter. Setting the timestamp to 0 means the 
 * action will trigger at the end of the audio track.
 * 
 * [Exact Time vs Not Exact]
 * Exact Time ON: Triggers ONLY if the current music time is exactly at the
 * timestamp (within a 150ms window). Best used on looping tracks where
 * the event should happen perfectly once every loop.
 * Exact Time OFF: Triggers as soon as the track passes the timestamp 
 * (current >= target). Best for cutscenes where you don't want to risk 
 * missing the trigger if the PC lags briefly during the exact beat, or
 * if the current audio is already past the timestamp when the command runs.
 * 
 * 
 * ----------------------------------------------------------------------------
 * ODUE_BattleBack Compatibility
 * ----------------------------------------------------------------------------
 * This plugin has extra features for ODUE_BattleBack (requires v1.4.2+).
 * You can sync battle background effects with music, and use the full
 * expanded battle background system functionality.
 * ----------------------------------------------------------------------------
 * Terms of use:
 *
 * 1. Please give credit to ODUE
 * 2. You can freely edit this plugin to your needs.
 * 3. This plugin is free for commercial and non-commercial projects.
 * 4. You can use this plugin for any type of project.
 * 5. You can send feature requests to me on platforms such as Reddit, 
 *    Github or YouTube. I will try to fulfill them to my best!
 * 
 * 
 * @param failsafeDuration
 * @text Audio failsafe duration
 * @desc Max duration to wait for audio trigger. Prevents infinite processing if audio doesn't load. In seconds.
 * @type number
 * @min 0
 * @max 9999
 * @default 300
 * 
 * @command wait
 * @description Wait in milliseconds (1/1000th of a second)
 * 
 * @arg duration
 * @desc The duration to wait in milliseconds. (1000 ms = 1 second ≈ 60 frames)
 * @type number
 * @min 0
 * @default 1000
 * 
 * @arg tickCompensation
 * @text Tick Compensation
 * @desc Remove half a frame's worth of time to compensate for processing time. Read plugin description for details.
 * @type boolean
 * @default true
 * 
 * @command turnSwitch
 * @text Audio: turn switch on/off
 * @desc Turns a switch on or off with audio cue.
 * 
 * @arg switchId
 * @text Switch ID
 * @desc The switch to turn on or off.
 * @type switch
 * @default 1
 * 
 * @arg switchState
 * @text Switch State
 * @desc Whether to turn the switch on or off.
 * @type boolean
 * @default true
 * @parent switchId
 * 
 * @arg timestamp
 * @text Audio timestamp
 * @desc Audio timestamp to trigger the switch change. Format is in seconds. 0 is end of audio.
 * @type number
 * @decimals 3
 * @default 0.000
 * 
 * @arg exactTime
 * @text Exact Time
 * @desc Only turn switch at exact timestamp. Otherwise will turn if timestamp has passed.
 * @type boolean
 * @default false
 * @parent timestamp
 * 
 * @arg onlyOnce
 * @text Only Once
 * @desc Only trigger switch change once, even if the audio loops. Can't be disabled if exact time is not used.
 * @type boolean
 * @default true
 * @parent exactTime
 * 
 * @arg audioToUse
 * @text Audio to use
 * @desc Choose whether to use current audio or a custom selected one for timing the switch change.
 * @type select
 * @option Current Audio
 * @value current
 * @option Custom Audio File
 * @value custom
 * @default current
 * 
 * @arg currentAudioType
 * @text Current Audio Type
 * @desc The type of current audio to use for timing. Ignored if using custom audio file.
 * @type select
 * @option BGM
 * @value bgm
 * @option BGS
 * @value bgs
 * @default bgm
 * @parent audioToUse
 * 
 * @arg customAudio
 * @text Custom Audio File
 * @desc Use a custom audio file instead. Does not support SE / ME. Ignored if using current audio for timing.
 * @type file
 * @dir audio/
 * @default
 * @parent audioToUse
 * 
 * 
 * @command changeBattleback
 * @text Audio: change battleback
 * @desc Changes the battleback with audio cue. Not compatible with ODUE_battleback.
 * 
 * @arg battleback1
 * @text Battleback 1
 * @desc The first battleback to switch to. Leave empty to not change.
 * @type file
 * @dir img/battlebacks1/
 * 
 * @arg battleback2
 * @text Battleback 2
 * @desc The second battleback to switch to. Leave empty to not change.
 * @type file
 * @dir img/battlebacks2/
 * 
 * @arg timestamp
 * @text Audio timestamp
 * @desc Audio timestamp to trigger the switch change. Format is in seconds. 0 is end of audio.
 * @type number
 * @decimals 3
 * @default 0.000
 * 
 * @arg exactTime
 * @text Exact Time
 * @desc Only turn switch at exact timestamp. Otherwise will turn if timestamp has passed.
 * @type boolean
 * @default false
 * @parent timestamp
 * 
 * @arg onlyOnce
 * @text Only Once
 * @desc Only trigger switch change once, even if the audio loops. Can't be disabled if exact time is not used.
 * @type boolean
 * @default true
 * @parent exactTime
 * 
 * @arg audioToUse
 * @text Audio to use
 * @desc Choose whether to use current audio or a custom selected one for timing the switch change.
 * @type select
 * @option Current Audio
 * @value current
 * @option Custom Audio File
 * @value custom
 * @default current
 * 
 * @arg currentAudioType
 * @text Current Audio Type
 * @desc The type of current audio to use for timing. Ignored if using custom audio file.
 * @type select
 * @option BGM
 * @value bgm
 * @option BGS
 * @value bgs
 * @default bgm
 * @parent audioToUse
 * 
 * @arg customAudio
 * @text Custom Audio File
 * @desc Use a custom audio file instead. Does not support SE / ME. Ignored if using current audio for timing.
 * @type file
 * @dir audio/
 * @default
 * @parent audioToUse
 * 
 * 
 * @command battlebackEffects
 * @text Audio: change battleback (ODUE_battleback)
 * @desc Allows you to set effects to battlebacks, as well as change them. Requires ODUE_battleback plugin.
 * 
 * @arg battlebacks
 * @text Change battlebacks
 * @desc Similar to ODUE_battleback's command, create a list of battlebacks. All previous will be removed.
 * @type file[]
 * @dir img/
 * 
 * @arg removeFilters
 * @text Remove All Effects
 * @desc Remove all effects from the battle background (not including scroll).
 * @type boolean
 * @default false
 * @parent battlebacks
 * 
 * @arg enableBlendMode
 * @text Set Blend Mode
 * @desc Set the blend mode for the battlebacks in the added order.
 * @type boolean
 * @default false
 * @parent battlebacks
 * 
 * @arg blendModes
 * @text Blend modes
 * @desc Blend modes to set for the battle backgrounds in the added order.
 * @type select[]
 * @option Normal
 * @value 0
 * @option Additive
 * @value 1
 * @option Multiply
 * @value 2
 * @option Screen
 * @value 3
 * @parent enableBlendMode
 * 
 * @arg enableScroll
 * @text Set Scroll
 * @desc Set the scroll speed for the battle background.
 * @type boolean
 * @default false
 * @parent battlebacks
 * 
 * @arg scrollBgid
 * @text Layer IDs (Scroll)
 * @type number[]
 * @min 1
 * @default ["1"]
 * @parent enableScroll
 * 
 * @arg scrollHorizontal
 * @text Horizontal Speed
 * @type number
 * @default 0.00
 * @min -100
 * @decimals 2
 * @parent enableScroll
 * 
 * @arg scrollVertical
 * @text Vertical Speed
 * @type number
 * @default 0.00
 * @min -100
 * @decimals 2
 * @parent enableScroll
 * 
 * @arg enableWave
 * @text Set Wave
 * @desc Make background wavy
 * @type boolean
 * @default false
 * @parent battlebacks
 * 
 * @arg waveBgid
 * @text Layer IDs (Wave)
 * @type number[]
 * @min 1
 * @default ["1"]
 * @parent enableWave
 * 
 * @arg waveAmplitude
 * @text Amplitude
 * @type number
 * @min 0
 * @max 50
 * @default 15
 * @parent enableWave
 * 
 * @arg waveWavelength
 * @text Wavelength
 * @type number
 * @min 10
 * @max 200
 * @default 130
 * @parent enableWave
 * 
 * @arg waveSpeed
 * @text Speed
 * @type number
 * @min 0.01
 * @max 20
 * @default 0.1
 * @decimals 2
 * @parent enableWave
 * 
 * @arg enableTwist
 * @text Set Twist
 * @desc Twist the battle background.
 * @type boolean
 * @default false
 * @parent battlebacks
 * 
 * @arg twistBgid
 * @text Layer IDs (Twist)
 * @type number[]
 * @min 1
 * @default ["1"]
 * @parent enableTwist
 * 
 * @arg twistRadius
 * @text Radius
 * @type number
 * @min 0
 * @max 1920
 * @default 1000
 * @parent enableTwist
 * 
 * @arg twistAngle
 * @text Angle
 * @type number
 * @min 0
 * @max 100
 * @default 1.00
 * @decimals 2
 * @parent enableTwist
 * 
 * @arg twistSpeed
 * @text Speed
 * @type number
 * @min 0.1
 * @max 20
 * @default 1.0
 * @decimals 1
 * @parent enableTwist
 * 
 * @arg enableHue
 * @text Set Hue/Brightness
 * @desc Continuous hue shifting of battle background.
 * @type boolean
 * @default false
 * @parent battlebacks
 * 
 * @arg hueBgid
 * @text Layer IDs (Hue)
 * @type number[]
 * @min 1
 * @default ["1"]
 * @parent enableHue
 * 
 * @arg hueType
 * @text Shift Easing
 * @type select
 * @option Linear
 * @value 0
 * @option Sine
 * @value 1
 * @default 0
 * @parent enableHue
 * 
 * @arg hueSpeed
 * @text Hue Speed
 * @type number
 * @min 1
 * @max 1000
 * @default 50
 * @parent enableHue
 * 
 * @arg hueRange
 * @text Hue Range
 * @type number
 * @min 0
 * @max 360
 * @default 360
 * @parent enableHue
 * 
 * @arg hueMinBright
 * @text Minimum Brightness
 * @type number
 * @min 0.00
 * @max 10.00
 * @default 1.00
 * @decimals 2
 * @parent enableHue
 * 
 * @arg hueMaxBright
 * @text Maximum Brightness
 * @type number
 * @min 0.00
 * @max 10.00
 * @default 1.00
 * @decimals 2
 * @parent enableHue
 * 
 * @arg hueBrightSpeed
 * @text Brightness Speed
 * @type number
 * @min 0
 * @max 1000
 * @default 0
 * @parent enableHue
 * 
 * @arg timestamp
 * @text Audio timestamp
 * @desc Audio timestamp to trigger the switch change. Format is in seconds. 0 is end of audio.
 * @type number
 * @decimals 3
 * @default 0.000
 * 
 * @arg exactTime
 * @text Exact Time
 * @desc Only turn switch at exact timestamp. Otherwise will turn if timestamp has passed.
 * @type boolean
 * @default false
 * @parent timestamp
 * 
 * @arg onlyOnce
 * @text Only Once
 * @desc Only trigger switch change once, even if the audio loops. Can't be disabled if exact time is not used.
 * @type boolean
 * @default true
 * @parent exactTime
 * 
 * @arg audioToUse
 * @text Audio to use
 * @desc Choose whether to use current audio or a custom selected one for timing the switch change.
 * @type select
 * @option Current Audio
 * @value current
 * @option Custom Audio File
 * @value custom
 * @default current
 * 
 * @arg currentAudioType
 * @text Current Audio Type
 * @desc The type of current audio to use for timing. Ignored if using custom audio file.
 * @type select
 * @option BGM
 * @value bgm
 * @option BGS
 * @value bgs
 * @default bgm
 * @parent audioToUse
 * 
 * @arg customAudio
 * @text Custom Audio File
 * @desc Use a custom audio file instead. Does not support SE / ME. Ignored if using current audio for timing.
 * @type file
 * @dir audio/
 * @default
 * @parent audioToUse
 * 
 * 
 * @command playAudio
 * @text Audio: play audio
 * @desc Plays a sound on an audio cue. Can be used for dynamic music or sound effects that sync with the music.
 * 
 * @arg audioFile
 * @text Audio File
 * @desc The audio to be played
 * @type file
 * @dir audio/
 * 
 * @arg volume
 * @text Volume
 * @desc Volume of the audio to play. 0-100.
 * @type number
 * @min 0
 * @max 100
 * @default 90
 * @parent audioFile
 * 
 * @arg pitch
 * @text Pitch
 * @desc Pitch of the audio to play. 50-150, where 100 is normal pitch.
 * @type number
 * @min 50
 * @max 150
 * @default 100
 * @parent audioFile
 * 
 * @arg pan
 * @text Pan
 * @desc Pan of the audio to play. -100 (left) to 100 (right), where 0 is normal.
 * @type number
 * @min -100
 * @max 100
 * @default 0
 * @parent audioFile
 * 
 * @arg timestamp
 * @text Audio timestamp
 * @desc Audio timestamp to trigger the switch change. Format is in seconds. 0 is end of audio.
 * @type number
 * @decimals 3
 * @default 0.000
 * 
 * @arg exactTime
 * @text Exact Time
 * @desc Only turn switch at exact timestamp. Otherwise will turn if timestamp has passed.
 * @type boolean
 * @default false
 * @parent timestamp
 * 
 * @arg onlyOnce
 * @text Only Once
 * @desc Only trigger switch change once, even if the audio loops. Can't be disabled if exact time is not used.
 * @type boolean
 * @default true
 * @parent exactTime
 * 
 * @arg audioToUse
 * @text Audio to use
 * @desc Choose whether to use current audio or a custom selected one for timing the switch change.
 * @type select
 * @option Current Audio
 * @value current
 * @option Custom Audio File
 * @value custom
 * @default current
 * 
 * @arg currentAudioType
 * @text Current Audio Type
 * @desc The type of current audio to use for timing. Ignored if using custom audio file.
 * @type select
 * @option BGM
 * @value bgm
 * @option BGS
 * @value bgs
 * @default bgm
 * @parent audioToUse
 * 
 * @arg customAudio
 * @text Custom Audio File
 * @desc Use a custom audio file instead. Does not support SE / ME. Ignored if using current audio for timing.
 * @type file
 * @dir audio/
 * @default
 * @parent audioToUse
 */
var ODUE = ODUE || {};
(() => {
    const failsafeDuration = (parseFloat(PluginManager.parameters("ODUE_Timing")["failsafeDuration"]) || 300) * 1000;

    PluginManager.registerCommand("ODUE_Timing", "wait", function(args) {
        const duration = parseInt(args.duration) || 0;
        const tickComp = (args.tickCompensation === "true" || args.tickCompensation === true) ? 8 : 0;
        
        const timeAtStart = performance.now();

        this._timeSyncEndTime = timeAtStart + duration - tickComp;
        this.setWaitMode("timesync_wait");
    });

    PluginManager.registerCommand("ODUE_Timing", "turnSwitch", function(args) {
        const switchId = parseInt(args.switchId);
        const switchState = args.switchState === "true";
        const timestamp = parseFloat(args.timestamp) || 0;
        const exactTime = args.exactTime === "true";
        const onlyOnce = args.onlyOnce === "true";
        const useCurrentAudio = (args.audioToUse === "current");
        const customAudioFile = useCurrentAudio ? null : args.customAudio || null;
        let audioType = args.currentAudioType || "bgm";

        if (!useCurrentAudio) {
            if (!customAudioFile) {
                console.warn("No custom audio file specified for turnSwitch command. Command will be ignored.");
                return;
            }

            audioType = customAudioFile.split('/')[0];
        }

        if (!$gameTemp._audioCues) $gameTemp._audioCues = [];
        $gameTemp._audioCues.push({
            audioType: audioType,
            customAudioFile: customAudioFile,
            switchId: switchId,
            switchState: switchState,
            timestamp: timestamp,
            exactTime: exactTime,
            onlyOnce: onlyOnce || !exactTime,
            createdAt: performance.now(),
            cueType: "switch"
        });
    });

    PluginManager.registerCommand("ODUE_Timing", "changeBattleback", function(args) {
        const battleback1 = args.battleback1 || null;
        const battleback2 = args.battleback2 || null;
        const timestamp = parseFloat(args.timestamp) || 0;
        const exactTime = args.exactTime === "true";
        const onlyOnce = args.onlyOnce === "true";
        const useCurrentAudio = (args.audioToUse === "current");
        const customAudioFile = useCurrentAudio ? null : args.customAudio || null;
        let audioType = args.currentAudioType || "bgm";

        if (!useCurrentAudio) {
            if (!customAudioFile) {
                console.warn("No custom audio file specified for changeBattleback command. Command will be ignored.");
                return;
            }

            audioType = customAudioFile.split('/')[0];
        }

        if (!$gameTemp._audioCues) $gameTemp._audioCues = [];
        $gameTemp._audioCues.push({
            audioType: audioType,
            customAudioFile: customAudioFile,
            battleback1: battleback1,
            battleback2: battleback2,
            timestamp: timestamp,
            exactTime: exactTime,
            onlyOnce: onlyOnce || !exactTime,
            createdAt: performance.now(),
            cueType: "battleback"
        });
    });

    PluginManager.registerCommand("ODUE_Timing", "battlebackEffects", function(args) {
        if (!ODUE.BattleBack) {
            console.warn("ODUE_BattleBack plugin not found. battlebackEffects command will be ignored.");
            return;
        }
        
        const timestamp = parseFloat(args.timestamp) || 0;
        const exactTime = args.exactTime === "true";
        const onlyOnce = args.onlyOnce === "true";
        const useCurrentAudio = (args.audioToUse === "current");
        const customAudioFile = useCurrentAudio ? null : args.customAudio || null;
        let audioType = args.currentAudioType || "bgm";

        if (!useCurrentAudio) {
            if (!customAudioFile) {
                console.warn("No custom audio file specified for battlebackEffects command. Command will be ignored.");
                return;
            }

            audioType = customAudioFile.split('/')[0];
        }

        if (!$gameTemp._audioCues) $gameTemp._audioCues = [];
        $gameTemp._audioCues.push({
            audioType: audioType,
            customAudioFile: customAudioFile,
            bbgArgs: args,
            timestamp: timestamp,
            exactTime: exactTime,
            onlyOnce: onlyOnce || !exactTime,
            createdAt: performance.now(),
            cueType: "battlebackEffects"
        });
    });

    PluginManager.registerCommand("ODUE_Timing", "playAudio", function(args) {
        const audioFile = args.audioFile;
        const timestamp = parseFloat(args.timestamp) || 0;
        const exactTime = args.exactTime === "true";
        const onlyOnce = args.onlyOnce === "true";
        const useCurrentAudio = (args.audioToUse === "current");
        const customAudioFile = useCurrentAudio ? null : args.customAudio || null;
        let audioType = args.currentAudioType || "bgm";

        if (!useCurrentAudio) {
            if (!customAudioFile) {
                console.warn("No custom audio file specified for playAudio command. Command will be ignored.");
                return;
            }

            audioType = customAudioFile.split('/')[0];
        }

        if (!$gameTemp._audioCues) $gameTemp._audioCues = [];
        $gameTemp._audioCues.push({
            audioType: audioType,
            customAudioFile: customAudioFile,
            playAudioFile: audioFile,
            timestamp: timestamp,
            exactTime: exactTime,
            onlyOnce: onlyOnce || !exactTime,
            createdAt: performance.now(),
            cueType: "playAudio"
        });
    });

    const Game_Interpreter_updateWaitMode = Game_Interpreter.prototype.updateWaitMode;
    Game_Interpreter.prototype.updateWaitMode = function() {
        if (this._waitMode === "timesync_wait") {
            if (performance.now() >= this._timeSyncEndTime) {
                this._waitMode = "";
                this._timeSyncEndTime = 0;
                return false;
            }
            return true;
        }
        
        return Game_Interpreter_updateWaitMode.call(this);
    };
    
    const _Game_Temp_initialize = Game_Temp.prototype.initialize;
    Game_Temp.prototype.initialize = function() {
        _Game_Temp_initialize.call(this);
        this._audioCues = [];
    };

    function processAudioCues() {
        if (!$gameTemp || !$gameTemp._audioCues) return;
        
        for (let i = $gameTemp._audioCues.length - 1; i >= 0; i--) {
            const cue = $gameTemp._audioCues[i];

            if (performance.now() - cue.createdAt > failsafeDuration) {
                console.warn("Audio cue failed to trigger within failsafe duration and will be removed:", cue);
                $gameTemp._audioCues.splice(i, 1);
                continue;
            }
            
            const audio = (cue.audioType === "bgs") ? AudioManager._bgsBuffer : AudioManager._bgmBuffer;
            // Wait for audio
            if ((!audio || !audio.isPlaying() || !audio.isReady())) {
                if (performance.now() - cue.createdAt > 5000) {
                    $gameTemp._audioCues.splice(i, 1);
                }
                continue;
            }

            if (cue.customAudioFile) {
                const isCustomAudioPlaying = (cue.customAudioFile.split('/')[1] === audio.name);
                if (!isCustomAudioPlaying) {
                    if (cue.hasCustomAudioPlayed) $gameTemp._audioCues.splice(i, 1);
                    continue;
                }
                else if (!cue.hasCustomAudioPlayed) {
                    cue.hasCustomAudioPlayed = true;
                }
            } else {
                if (!cue.lockedAudioName) {
                    cue.lockedAudioName = audio.name;
                } else if (cue.lockedAudioName !== audio.name) {
                    // Make sure to erase if audio gets changed
                    $gameTemp._audioCues.splice(i, 1);
                    continue;
                }
            }

            const currentPos = audio.seek();
            let targetTime = cue.timestamp;
            let duration = audio._totalTime || (audio._buffer ? audio._buffer.duration : 0) || 0;

            if (targetTime === 0) {
                targetTime = duration;
                if (targetTime === 0) continue; // If audio not yet loaded
            }

            let shouldTrigger = false;

            if (cue.exactTime) {
                // strict timing
                if (currentPos >= targetTime && currentPos <= targetTime + 0.15
                    && (!cue._lastTriggerTime || performance.now() - cue._lastTriggerTime > 200)
                ) {
                    shouldTrigger = true;
                    cue._lastTriggerTime = performance.now();
                }
            } else {
                if (currentPos >= targetTime) {
                    shouldTrigger = true;
                }
            }

            if (shouldTrigger) {
                switch (cue.cueType) {
                    case "switch":
                        $gameSwitches.setValue(cue.switchId, cue.switchState);
                        break;

                    case "battleback":
                        $gameMap._battleback1Name = cue.battleback1 || $gameMap._battleback1Name;
                        $gameMap._battleback2Name = cue.battleback2 || $gameMap._battleback2Name;
                        if (SceneManager._scene instanceof Scene_Battle) {
                            SceneManager._scene._spriteset.refreshBbg();
                        }
                        break;

                    case "battlebackEffects":
                        // Change Background Layers
                        if (cue.bbgArgs.battlebacks && cue.bbgArgs.battlebacks !== "[]") {
                            PluginManager.callCommand(this, "ODUE_BattleBack", "setBackgrounds", {
                                battlebacks: cue.bbgArgs.battlebacks
                            });
                        }
                        
                        // Remove Filters
                        if (cue.bbgArgs.removeFilters === "true") {
                            PluginManager.callCommand(this, "ODUE_BattleBack", "removeFilters", {});
                        }

                        // Blend Mode
                        if (cue.bbgArgs.enableBlendMode === "true") {
                            PluginManager.callCommand(this, "ODUE_BattleBack", "setBlendMode", {
                                blendModes: cue.bbgArgs.blendModes || "[]"
                            });
                        }

                        // Scroll
                        if (cue.bbgArgs.enableScroll === "true") {
                            PluginManager.callCommand(this, "ODUE_BattleBack", "setScroll", {
                                bgid: cue.bbgArgs.scrollBgid || "['1']",
                                horizontalScroll: cue.bbgArgs.scrollHorizontal || "0.00",
                                verticalScroll: cue.bbgArgs.scrollVertical || "0.00"
                            });
                        }

                        // Wave
                        if (cue.bbgArgs.enableWave === "true") {
                            PluginManager.callCommand(this, "ODUE_BattleBack", "setWave", {
                                bgid: cue.bbgArgs.waveBgid || "['1']",
                                amplitude: cue.bbgArgs.waveAmplitude || "15",
                                wavelength: cue.bbgArgs.waveWavelength || "130",
                                speed: cue.bbgArgs.waveSpeed || "0.1"
                            });
                        }

                        // Twist
                        if (cue.bbgArgs.enableTwist === "true") {
                            PluginManager.callCommand(this, "ODUE_BattleBack", "twist", {
                                bgid: cue.bbgArgs.twistBgid || "['1']",
                                radius: cue.bbgArgs.twistRadius || "1000",
                                angle: cue.bbgArgs.twistAngle || "1.00",
                                speed: cue.bbgArgs.twistSpeed || "1.0"
                            });
                        }

                        // Hue / Brightness
                        if (cue.bbgArgs.enableHue === "true") {
                            PluginManager.callCommand(this, "ODUE_BattleBack", "hue", {
                                bgid: cue.bbgArgs.hueBgid || "['1']",
                                type: cue.bbgArgs.hueType || "0",
                                speed: cue.bbgArgs.hueSpeed || "50",
                                range: cue.bbgArgs.hueRange || "360",
                                minimumBrightness: cue.bbgArgs.hueMinBright || "1.00",
                                maximumBrightness: cue.bbgArgs.hueMaxBright || "1.00",
                                brightnessSpeed: cue.bbgArgs.hueBrightSpeed || "0"
                            });
                        }
                        break;

                    case "playAudio":
                        const audioParams = {
                            name: cue.playAudioFile.split('/')[1],
                            pan: cue.pan || 0,
                            pitch: cue.pitch || 100,
                            volume: cue.volume || 90
                        };
                        switch (cue.playAudioFile.split('/')[0]) {
                            case "bgm":
                                AudioManager.playBgm(audioParams);
                                break;
                            case "bgs":
                                AudioManager.playBgs(audioParams);
                                break;
                            case "se":
                                AudioManager.playSe(audioParams);
                                break;
                            case "me":
                                AudioManager.playMe(audioParams);
                                break;
                        }
                        break;
                }

                if (cue.onlyOnce) {
                    $gameTemp._audioCues.splice(i, 1);
                }
            }
        }
    }

    const _Game_Map_update = Game_Map.prototype.update;
    Game_Map.prototype.update = function(sceneActive) {
        _Game_Map_update.call(this, sceneActive);
        processAudioCues();
    };

    const _Scene_Battle_update = Scene_Battle.prototype.update;
    Scene_Battle.prototype.update = function() {
        _Scene_Battle_update.call(this);
        processAudioCues();
    };

    // BBG related
    Spriteset_Battle.prototype.refreshBbg = function() {
        if (!this._back1Sprite || !this._back2Sprite) return;
        
        this._back1Sprite.bitmap = this._back1Sprite.battleback1Bitmap();
        this._back2Sprite.bitmap = this._back2Sprite.battleback2Bitmap();
        this._back1Sprite.origin.x = 0;
        this._back2Sprite.origin.x = 0;
        this._back1Sprite.origin.y = 0;
        this._back2Sprite.origin.y = 0;
    };
})();