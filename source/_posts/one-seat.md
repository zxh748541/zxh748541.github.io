---
title: "How did we both get seat 12?"
date: 2026-12-27 19:00:00
summary: "Follow two cashiers through one ticket sale and see exactly when a shared key needs to change hands."
topic: 'Concurrency'
lesson: s03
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
