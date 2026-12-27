---
title: Why does the Stop button freeze?
date: 2026-12-27 20:00:00
summary: A camera is waiting for its next frame. Does your click have to wait too?
topic: Threads
lesson: s01
---

You press Record. The preview freezes, so you press Stop. Nothing happens. A second later the picture changes, and suddenly the camera stops.

What did the next picture have to do with your click?

## One worker, two jobs

Imagine a receptionist who answers the phone and greets visitors. If the receptionist stays on hold, everyone at the desk has to wait.

A camera app can have the same problem. A **thread** is one sequence of steps that a program follows. Imagine one thread doing both jobs.

1. Ask the camera for the next frame and wait until it arrives.
2. Show that frame on the screen.
3. Check whether anyone clicked Stop.

If the camera takes a second to send a frame, that thread spends a second at step one. The click may already be waiting in a queue. The app has yet to reach step three.

## Give the button its own way to respond

Let a worker thread wait for frames. The interface thread can keep checking for clicks. When you press Stop, it can immediately show **Stopping…** and signal the worker to finish.

The worker still needs a way to leave the wait. Some devices let the app cancel a pending request. Others can be checked with a timeout. The interface should show **Stopped** only when recording has really finished.

## A quick check

If the camera cable comes loose, which part of the app should still respond?

The interface. You should be able to cancel the recording or close the window even if the device never sends another frame.
