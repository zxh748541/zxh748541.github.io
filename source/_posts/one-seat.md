---
title: "How did we both get seat 12?"
date: 2026-12-27 19:00:00
summary: "Follow two cashiers through one ticket sale and see exactly when a shared key needs to change hands."
topic: 'Concurrency'
lesson: s03
cnTitle: "怎么咱俩买的都是 12 号座？"
cnSummary: "跟着两位售票员卖一次票，看看他们手里那把共用的钥匙，到底什么时候才能交给对方。"
cnTopic: "并发"
cnBody: "你拿着 12 号座的票，沿着过道走过去，发现座位上已经有人了。两张票放在一起一看，同一场演出、同一个时间，连座位号都一样。你俩还是在不同窗口买的票。\n\n这事是怎么发生的？\n\n## 回到售票窗口\n\n只剩下 12 号这一个座位了。两位售票员共用一张座位表。留意一下，他们先后做了什么。\n\n1. 玛雅帮你查座位表。12 号还空着。\n2. 你掏钱包的时候，本也在帮另一位顾客查票。他看到的 12 号也是空的。\n3. 玛雅在 12 号旁边标上“已售”，给你打了票。\n4. 本记得自己刚才看到的是空座，也在 12 号旁边标上“已售”，又打出一张票。\n\n座位表上，12 号旁边只有一个“已售”。可拿着票往剧场里走的，有两个人。\n\n## 钥匙该给谁？\n\n假设售票员得用钥匙才能打开座位表，钥匙只有一把。\n\n玛雅拿到钥匙，查了 12 号，标上“已售”。她把钥匙还回去，然后才给你打票。本拿到钥匙时，就能看到这个座位已经卖掉了。\n\n程序里的两条线程，也可以像共用这把钥匙一样，共用一把**互斥锁**。从查座位到记下这笔交易，做决定的整个过程里，线程都得拿着这把锁。\n\n## 要是玛雅刚查完就把钥匙还了呢？\n\n两位顾客还有可能都买到 12 号座的票吗？\n\n有可能。玛雅还没来得及标上“已售”，本就可能拿到钥匙，查到 12 号还空着。就算两个人后来都重新拿了钥匙才去登记，也已经晚了。他们早把同一个座位许给了两位顾客。\n"
---

You walk down the aisle with a ticket for seat 12. Someone is already sitting there. You compare tickets. Same show, same time, same seat. You even bought them at different windows.

How did that happen?

## Go back to the ticket windows

Seat 12 is the last one left. The two cashiers share a seating chart. Watch the order of their actions.

1. Maya checks the chart for you. Seat 12 is free.
2. While you get your wallet out, Ben checks for another customer. He sees the same empty seat.
3. Maya marks seat 12 as sold and prints your ticket.
4. Ben remembers seeing an empty seat. He marks it as sold and prints a second ticket.

The chart has one mark beside seat 12. Two people are walking into the theater.

## Who gets the key?

Imagine the cashiers need a key to open the seating chart. There is only one copy.

Maya takes the key, checks seat 12, and marks it as sold. She returns the key before printing your ticket. When Ben gets the key, he sees the sale.

In a program, two threads can use a **mutex** like that shared key. Each thread holds it through the whole decision, from checking the seat to recording the sale.

## What if Maya returns the key after checking?

Could both customers still get tickets?

Yes. Ben could take the key and check while the seat still looks free. Even if each cashier takes the key again to record the sale, both have already promised the same seat to different people.
