---
title: Why does the Stop button freeze?
date: 2026-12-27 20:00:00
summary: A camera is waiting for its next frame. Does your click have to wait too?
topic: Threads
lesson: s01
cnTitle: "为什么按了“停止”却没反应？"
cnSummary: "相机正在等下一帧画面。你按下“停止”，也得跟着等吗？"
cnTopic: "线程"
cnBody: "你点了“录像”，预览画面却卡住了。你又点了“停止”，没反应。一秒钟后，画面刚一动，录像突然就停了。\n\n下一张画面什么时候来，跟你点按钮有什么关系？\n\n## 一个人，两份活儿\n\n想象一下，前台只有一个人，既要接电话，又要接待访客。要是电话那头一直让他“请稍候”，他又只能守着电话，柜台前的人也就得跟着等。\n\n相机应用也可能遇到同样的麻烦。程序里的一条**线程**，就是按顺序一步步执行指令的一条路径。假设只有一条线程，既要处理画面，又要管按钮，每次都按这个顺序来。\n\n1. 向相机要下一帧画面，等它传过来。\n2. 把这一帧显示在屏幕上。\n3. 看看有没有人点过“停止”。\n\n如果相机要用一秒钟才能传来一帧，这条线程就会在第一步等上一秒。你点击按钮的消息可能早就排进了队列，可程序还没走到第三步。\n\n## 让按钮能及时回应\n\n让一条工作线程专门等画面，界面线程就能继续留意你有没有点按钮。你按下“停止”时，界面可以立刻显示**正在停止……**，同时通知工作线程收尾。\n\n还得想办法让工作线程从等待中退出来。有的设备允许应用取消正在等待的请求，有的可以设个超时时间，等到时间就回来检查一下。只有录像真的结束了，界面才能显示**已停止**。\n\n## 想一想\n\n如果相机的连接线松了，应用里哪个部分还应该能响应你的操作？\n\n界面。就算设备再也传不来下一帧，你也应该能取消录像或者关掉窗口。\n"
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
