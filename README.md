# <p align=center>accurate-timing-MZ</p>
## Wait for seconds and music synchronization plugin for RPG Maker MZ

### Install instructions
Download the `ODUE_Timing.js` file and drop it into the `js/plugins` folder inside your project.

### Description:
```
This plugin provides tools for exact timing in RPG Maker MZ, bypassing the 
default frame-based waiting system. It also allows you to use audio 
timestamps to trigger events, delivering (almost) perfect sync for rhythm
elements, cutscenes, or battle effects.

----------------------------------------------------------------------------
Feature 1: Precise Wait Command
----------------------------------------------------------------------------
Instead of waiting by frames (e.g., 60 frames), use the "wait" command 
to wait exact milliseconds (e.g., 1000 ms = 1 second).

Tick Compensation: By default, the plugin will subtract 8ms (half a frame)
to compensate for MZ's internal processing delays. For most projects, leaving
this ON guarantees perfect real-world tempo syncing despite engine lag.

----------------------------------------------------------------------------
Feature 2: Audio Time Cues
----------------------------------------------------------------------------
Trigger events using exact seconds of a BGM/BGS track. With switches, you
can create parallel (common) events to run full events when the music hits
the timestamp.

[Getting Audio Timestamps]
Use software like Audacity to load your music and find the timeline
point you want (e.g., 12.350 seconds for a beat drop). Put that number in
the timestamp parameter. Setting the timestamp to 0 means the 
action will trigger at the end of the audio track.

[Exact Time vs Not Exact]
Exact Time ON: Triggers ONLY if the current music time is exactly at the
timestamp (within a 150ms window). Best used on looping tracks where
the event should happen perfectly once every loop.
Exact Time OFF: Triggers as soon as the track passes the timestamp 
(current >= target). Best for cutscenes where you don't want to risk 
missing the trigger if the PC lags briefly during the exact beat, or
if the current audio is already past the timestamp when the command runs.


----------------------------------------------------------------------------
ODUE_BattleBack Compatibility
----------------------------------------------------------------------------
This plugin has extra features for ODUE_BattleBack (requires v1.4.2+).
You can sync battle background effects with music, and use the full
expanded battle background system functionality.
----------------------------------------------------------------------------
```

### Terms of use:

1. Please give credit to ODUE
2. You can freely edit this plugin to your needs.
3. This plugin is free for commercial and non-commercial projects.
4. You can use this plugin for any type of project.
5. You can send feature requests to me on platforms such as Reddit, Github or YouTube. I will try to fulfill them to my best!
