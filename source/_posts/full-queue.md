---
title: "Where does the third drink go?"
date: 2026-12-27 18:00:00
summary: "A two-cup shelf shows why a busy camera may have to wait for the recorder."
topic: 'Queues'
lesson: s05
cnTitle: "第三杯果汁放哪儿？"
cnSummary: "取餐架只能放两杯果汁。看懂了这个小架子，你就知道相机拍得太快时，为什么也得等一等。"
cnTopic: "队列"
cnBody: "你在果汁摊帮忙。取餐架只能放两杯果汁，第三杯刚倒好，架子上两个位置都满了。顾客都付过钱了，三杯果汁一杯也不能丢。\n\n手里这杯，现在能放上去吗？\n\n## 看看这几杯果汁怎么排队\n\n摊上按果汁做好的先后顺序出餐。给每杯果汁编个号，看看顾客来取一次餐，会发生什么。\n\n1. 1 号杯先上架，2 号杯排在它后面。\n2. 你做好了 3 号杯。两个位置都被占了，你只好先拿在手里。\n3. 顾客取走了 1 号杯，架子上空出一个位置。\n4. 你把 3 号杯放到空位上。哪怕它离顾客更近，下一杯也还是先取 2 号。\n\n这样排成的一队，就叫**队列**。在这个小架子上，谁先排进来，谁就先出去。\n\n## 现在，按下“录像”\n\n相机拍得快，录像程序保存画面却慢一些。假设中间有个队列，只放得下两帧画面，而且每一帧都得保留。\n\n两个位置都满了，负责拍摄的线程想把第 3 帧放进队列，就只能等一等。这种等法，在这里就叫*阻塞*。这时，录像程序仍然可以取走第 1 帧，开始保存。\n\n## 第 3 帧得等第 1 帧存完吗？\n\n不用。这个例子里，录像程序先把第 1 帧从架子上拿下来，再慢慢保存。它还在忙着存第 1 帧时，第 3 帧就已经有地方放了。下一帧轮到谁？还是第 2 帧。\n"
---

You are working at a juice stand. The pickup shelf holds two cups. You have just poured a third drink, and both spots are full. Every customer has paid, so you need to keep all three drinks.

Can you put your cup down yet?

## Follow the cups

The stand serves drinks in the order they arrive. Number the cups and follow them through one pickup.

1. Cup 1 arrives first. Cup 2 joins the line behind it.
2. You finish cup 3. Both spots are taken, so you hold it.
3. A customer picks up cup 1. One spot opens up.
4. You put cup 3 in the open spot. Cup 2 still goes next, even if cup 3 sits closer to the customer.

That line is a **queue**. On this little shelf, the order depends on when a cup joined the line.

## Now press Record

A camera takes pictures faster than the recorder can save them. Imagine a queue with room for two pictures. The camera must keep every picture.

When both spots are full, the camera thread waits to put picture 3 into the queue. This is what *blocking* means here. The recorder can still take picture 1 out and start saving it.

## Does picture 3 have to wait for the save to finish?

No. In this example, the recorder takes picture 1 off the shelf before saving it. That leaves a spot for picture 3 while the recorder is still busy. Picture 2 is next in line.
