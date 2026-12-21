# RootsSecure · Gunjan Pal

Canonical: https://gunjan-portfolio-zeta.vercel.app/projects/rootssecure.html
Org: https://github.com/RootsSecure
Repos: https://github.com/RootsSecure/algo_main (hybrid Python and C++ edge platform) and https://github.com/RootsSecure/app (Kotlin Android command center)

In plain words: a land owner living abroad cannot watch an empty plot in India every day. RootsSecure turns a Raspberry Pi camera into a local sentinel that spots suspicious activity and sends a phone alert with photo proof to an Android command center that keeps working even without internet.

## Idea

RootsSecure is a digital watchtower for NRI plot owners, covering live feeds, historical incident timelines and algorithmic threat triage for physical real estate. The rule is evaluate locally first and escalate only when it matters: a Raspberry Pi edge node watches the camera feed, filters normal motion, and real alerts travel as small structured JSON messages over MQTT so the system stays useful on weak rural mobile networks. The phone side is a local first Android command center in Kotlin that connects directly to the camera node, caches alerts offline and keeps listening in the background.

## System design and data flow

* Edge (algo_main), hybrid Python/C++: a native C++ core (`sentinel_edge/vision_cpp/vision_bindings.cpp`, built with Pybind11 and CMake into `sentinel_vision.so`) opens the Raspberry Pi camera over V4L2 and reads frames on a dedicated capture thread with mutex and atomic guards. The C++ core applies OpenCV MOG2 background subtraction to drop static frames, then runs INT8 NCNN YOLO detection with Vulkan compute and 4 threads for JCB machines, tractors and humans. The Python layer owns rules, paho-mqtt publishing, logging and the local broker.
* Alert contract: the Logic Engine requires a 5 frame sustained confidence signal before escalating. Accepted events become structured JSON alerts with 1080p photo proof and AI reasoning, published on sentinel/+/alerts through the local broker at 192.168.4.1:1883; hourly hardware health (CPU temperature, battery level) goes on sentinel/+/heartbeat.
* Android (app): HiveMQ keeps a local MQTT socket to the Pi, the domain layer classifies severity and connection state, Room caches alerts for offline review and a persistent background service keeps listening while the screen is off or the app is closed. MVVM and StateFlow drive the Jetpack Compose command center.
* Python companion: algo_main persists threats to SQLite and drives a Kivy control UI; PyJNIus launches the native LiveCameraActivity.kt view. Desktop simulation bypasses MQTT and emits sample telemetry every 10 seconds for UI tests.
* Privacy boundary: the phone talks straight to the Raspberry Pi over the local Wi Fi hotspot; no data goes to Google, AWS or another cloud provider, and internet is not required for alerts on the same network as the Pi.

## Stack

Python 3.12, C++, Pybind11, CMake, V4L2, OpenCV MOG2, NCNN YOLO INT8 with Vulkan compute, paho-mqtt, Kotlin, Jetpack Compose, MVVM, StateFlow, Clean Architecture, Room, HiveMQ MQTT client, SQLite, Kivy, PyJNIus, Raspberry Pi.

## Status

* Two MIT licensed public repos under the RootsSecure organisation: algo_main (hybrid Python 3.12 and C++ native vision core, with a GitHub Actions CI workflow) and app (Kotlin), started and last updated in April 2026. Both sides read the same JSON alert contract over MQTT.
* Edge vision with fewer false alarms: native C++ V4L2 capture, MOG2 motion gate, INT8 NCNN YOLO detection and the 5 frame sustained confidence rule.
* Local first privacy: alerts work over the Pi local Wi Fi hotspot without internet; a persistent background service and Room cache keep them available offline; a 1080p photo arrives with AI reasoning such as a JCB machine detected for more than five minutes.
* Hourly heartbeat messages carry hardware health such as CPU temperature and battery level on sentinel/+/heartbeat, alongside event payloads on sentinel/+/alerts.

## Reading

MQTT (https://mqtt.org/), NCNN (https://github.com/Tencent/ncnn), OpenCV background subtraction tutorial (https://docs.opencv.org/4.x/d1/dc5/tutorial_background_subtraction.html), HiveMQ MQTT client (https://github.com/hivemq/hivemq-mqtt-client), Jetpack Compose (https://developer.android.com/jetpack/compose), Android Room (https://developer.android.com/training/data-storage/room).
