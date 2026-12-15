# Màu chưa nối được token (2026-11-25)

Luật (user 25/11): màu trùng đúng giá trị VÀ đúng vai trò (chữ / nền / viền, theo thuộc tính CSS hoặc tên biến) với đúng một token DLS thì nối; biến thang màu thuần (`--color-blue-100`) nối vào palette cùng giá trị; còn lại ghi vào đây.
Đã nối: **75** · Còn lại: **1592**.

## Theo lý do
- 968 — không rõ vai trò (gradient, shadow, biến không tên vai trò…)
- 425 — TS/TSX (dữ liệu/canvas) — không tự nối
- 57 — không có token foreground nào cùng giá trị
- 42 — không có token background nào cùng giá trị
- 34 — nhiều token cùng vai trò foreground cùng giá trị
- 24 — không có token border nào cùng giá trị
- 19 — nhiều token cùng vai trò background cùng giá trị
- 10 — có token cùng giá trị nhưng khác vai trò (border)
- 6 — có token cùng giá trị nhưng khác vai trò (background)
- 5 — có token cùng giá trị nhưng khác vai trò (foreground)
- 2 — nhiều token cùng vai trò border cùng giá trị

## Theo file

### apps/vinclub/dls/react/tokens.css (583)
| dòng | giá trị | lý do |
|---|---|---|
| 81 | `#0a1d36` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 82 | `#292728` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 83 | `#d9b06f` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 84 | `#9e0025` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 85 | `#c9a86a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 96 | `#080808` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-primary, vp-color-foreground-inverse-strong, vp-color-foreground-black, vp-color-foreground-native |
| 98 | `#fff` | nhiều token cùng vai trò background cùng giá trị: vp-color-background-surface-primary, vp-color-background-surface-primary-elevated, vp-color-background-contextual-white, vp-color-background-contextual-overlay-evaluated |
| 99 | `#f3f3f3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 100 | `#1f1f1f` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 102 | `#e5e5e5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 103 | `#0a0a0a0d` | không có token background nào cùng giá trị |
| 104 | `#eb002b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 105 | `#f3f3f3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 106 | `#737373` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-tertiary, vp-color-foreground-placeholder, vp-color-foreground-hint |
| 123 | `#ffffff` | nhiều token cùng vai trò background cùng giá trị: vp-color-background-surface-primary, vp-color-background-surface-primary-elevated, vp-color-background-contextual-white, vp-color-background-contextual-overlay-evaluated |
| 181 | `#ecfeff` | nhiều token cùng vai trò background cùng giá trị: vp-color-decor-background-cyan-subtle, vp-color-decor-background-blue-subtle-2 |
| 189 | `#ffffff00` | không có token background nào cùng giá trị |
| 190 | `#ffffff` | nhiều token cùng vai trò background cùng giá trị: vp-color-background-surface-primary, vp-color-background-surface-primary-elevated, vp-color-background-contextual-white, vp-color-background-contextual-overlay-evaluated |
| 191 | `#00000000` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 192 | `#00000000` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 197 | `#ffffff29` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 198 | `#ffffff59` | không có token border nào cùng giá trị |
| 214 | `#cfe9ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 226 | `#ffafdb` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 227 | `#ffeaa3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 228 | `#a9f8e5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 229 | `#a8d2ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 230 | `#d9b4ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 238 | `#000` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 239 | `#f5f6f4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 240 | `#879397` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 241 | `#111211` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 242 | `#b4a060` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 243 | `#dfcf82` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 244 | `#29271d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 245 | `#1b1d1c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 246 | `#454d4e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 327 | `#ecda80` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 328 | `#a29760` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 329 | `#2b291e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 368 | `rgba(15,17,23,.78)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 369 | `rgba(255,255,255,.065)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 370 | `#f5f5f7` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 371 | `#b4b4bf` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 372 | `#90909c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 373 | `rgba(255,255,255,.12)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 374 | `rgba(21,23,31,.82)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 375 | `rgba(8,10,15,.72)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 378 | `#e2be79` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 379 | `#fff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 386 | `rgba(255,255,255,.16)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 391 | `#8a754e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 392 | `#1c1c1e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 393 | `#161922` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 394 | `#b3823c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 395 | `rgba(255,255,255,.08)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 532 | `#ffb3c6` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 533 | `#ffe39a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 534 | `#b9ffb0` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 535 | `#9ad9ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 536 | `#d2b3ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 537 | `#fff1c2` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 538 | `#9af5ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 539 | `#ffc2ec` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 546 | `#9e0025` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 547 | `#292728` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 550 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 551 | `#d7b16d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 552 | `#b7853e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 553 | `#38b7c7` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 554 | `#247c9b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 555 | `#d5cdd3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 556 | `#9baec5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 557 | `#a2a1ad` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 558 | `#b69c68` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 563 | `#e5fbff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 564 | `#82cfdb` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 565 | `#34829b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 566 | `#fff0ca` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 567 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 568 | `#d1d9e0` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 569 | `#8898ab` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 570 | `#f5f8ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 571 | `#cbd9e7` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 572 | `#8494b1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 573 | `#bdeee7` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 574 | `#d8c7ed` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 576 | `#000000` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 607 | `#f6dfae` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 608 | `#6f1217` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 609 | `rgba(255, 255, 255, 0)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 610 | `rgba(255, 255, 255, .13)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 611 | `rgba(0, 0, 0, .1)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 619 | `#fff4dc` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 620 | `rgba(255, 255, 255, .42)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 622 | `#1b1c1d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 623 | `rgba(255, 220, 190, .4)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 624 | `rgba(255, 210, 150, .25)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 625 | `rgba(20, 8, 4, .16)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 626 | `rgba(20, 8, 4, .2)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 640 | `#3b2a22` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 641 | `#f6d67e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 642 | `rgba(255, 255, 255, .16)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 644 | `rgba(255, 255, 255, .14)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 645 | `rgba(31, 26, 24, .12)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 646 | `#141210` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 647 | `rgba(0, 0, 0, .12)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 648 | `rgba(0, 0, 0, .3)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 650 | `rgba(255, 255, 255, .72)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 651 | `#181c1f` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 652 | `rgba(24, 28, 31, .6)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 653 | `rgba(255, 255, 255, .2)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 654 | `rgba(255, 255, 255, .55)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 655 | `rgba(255, 255, 255, .8)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 656 | `rgba(255, 255, 255, .3)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 657 | `rgba(255, 255, 255, .08)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 658 | `rgba(255, 255, 255, .45)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 659 | `rgba(255, 255, 255, .28)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 660 | `rgba(0, 0, 0, .24)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 661 | `rgba(255, 255, 255, .78)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 662 | `rgba(255, 255, 255, .4)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 663 | `rgba(60, 40, 20, .06)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 664 | `rgba(60, 40, 20, .12)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 665 | `#2a1f1a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 666 | `rgba(0, 0, 0, .38)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 668 | `rgba(255, 255, 255, .22)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 669 | `rgba(0, 0, 0, .2)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 672 | `rgba(255, 255, 255, .9)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 673 | `rgba(31, 26, 24, .04)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 674 | `rgba(31, 26, 24, .09)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 677 | `#151515` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 678 | `rgba(255, 255, 255, .5)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 679 | `rgba(255, 255, 255, .7)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 680 | `rgba(255, 255, 255, .35)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 681 | `rgba(255, 255, 255, .1)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 682 | `rgba(255, 255, 255, .12)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 683 | `rgba(255, 255, 255, .06)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 685 | `rgba(255, 255, 255, .25)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 687 | `#1f1712` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 688 | `#e8c88a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 689 | `rgba(217, 176, 111, .22)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 690 | `rgba(217, 176, 111, .28)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 691 | `rgba(0, 0, 0, .45)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 692 | `rgba(217, 176, 111, .3)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 693 | `#f3d79f` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 694 | `rgba(255, 248, 230, .7)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 695 | `rgba(120, 85, 30, .18)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 699 | `#0a0a0a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 700 | `#facc15` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 701 | `#c7c7c7` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 702 | `rgb(255 255 255 / 10%)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 703 | `rgb(115 115 115 / 16%)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 704 | `rgb(255 255 255 / 55%)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 709 | `rgb(8 8 8 / 12%)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 710 | `rgb(0 0 0 / 55%)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 712 | `#f5f5f5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 713 | `#e9dfc5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 714 | `#1f1f1f` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 715 | `rgb(53 51 48 / 78%)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 716 | `rgb(17 18 18 / 88%)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 717 | `rgb(255 255 255 / 24%)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 718 | `rgb(255 255 255 / 12%)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 719 | `rgb(0 0 0 / 24%)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 720 | `rgb(255 255 255 / 28%)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 721 | `rgb(255 255 255 / 16%)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 722 | `rgb(0 0 0 / 8%)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 723 | `rgb(0 0 0 / 66%)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 728 | `#8a5a3c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 729 | `#f4f3f1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 730 | `#fbfaf8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 731 | `#c79a54` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 732 | `#e3c07c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 733 | `#fbedb9` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 734 | `#eccb86` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 735 | `#cfa45e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 736 | `#b98c49` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 738 | `#2a1c08` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 739 | `#050505` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 740 | `rgba(8, 4, 3, .42)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 741 | `rgba(10, 5, 4, .42)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 745 | `#4a342d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 746 | `rgba(255, 255, 255, .34)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 747 | `rgba(0, 0, 0, .44)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 748 | `#060606` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 750 | `rgba(255, 240, 225, .34)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 751 | `rgba(0, 0, 0, .55)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 752 | `#c9cbce` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 753 | `#e3e4e6` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 754 | `#f7f7f8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 755 | `#dfe0e3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 756 | `#c2c4c8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 757 | `#16181a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 758 | `rgba(255, 255, 255, .95)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 759 | `#f1ece6` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 760 | `#f8f5f1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 761 | `#efe9ec` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 762 | `#e6e9ee` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 763 | `#1b1a19` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 764 | `#24262a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 765 | `#3a3d42` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 766 | `#54575c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 767 | `#33363a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 768 | `#1f2124` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 769 | `#f6f6f5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 770 | `rgba(0, 0, 0, .26)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 771 | `#a9acb0` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 772 | `#cfd1d4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 773 | `#b4b7bb` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 774 | `#8f9296` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 775 | `#f4f5f6` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 776 | `#74777b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 777 | `#e6e7e9` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 778 | `#9a9da1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 780 | `rgba(40, 42, 46, .5)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 781 | `rgba(255, 255, 255, .75)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 782 | `rgba(0, 0, 0, .25)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 785 | `rgba(0, 0, 0, .6)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 786 | `rgba(70, 44, 8, .55)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 787 | `rgba(255, 240, 200, .7)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 788 | `rgba(255, 255, 255, .05)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 789 | `rgba(0, 0, 0, .5)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 790 | `rgba(31, 26, 24, .1)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 791 | `rgba(31, 26, 24, .14)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 792 | `rgba(0, 0, 0, .14)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 798 | `rgba(31, 26, 24, .06)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 799 | `rgba(31, 26, 24, .07)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 800 | `rgba(31, 26, 24, .08)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 801 | `rgba(31, 26, 24, .05)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 802 | `rgba(255, 255, 255, .03)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 803 | `rgba(31, 26, 24, .16)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 804 | `#030303` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 805 | `rgba(255, 255, 255, .07)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 807 | `rgba(255, 255, 255, .62)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 808 | `#17181a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 809 | `rgba(0, 0, 0, .22)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 810 | `#2b2d30` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 811 | `#0c0c0d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 812 | `#5c5e62` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 813 | `rgba(0, 0, 0, .34)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 814 | `#131416` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 815 | `#9da0a5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 816 | `#101113` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 817 | `#8a8d91` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 819 | `rgba(255, 255, 255, .24)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 820 | `rgba(255, 255, 255, .6)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 821 | `rgba(31, 26, 24, .02)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 822 | `rgba(255, 255, 255, .36)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 823 | `#e6d2b4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 824 | `#2a2015` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 825 | `#e4b5a3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 826 | `#2d1a14` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 827 | `#c8d9e4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 828 | `#142028` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 829 | `#1f2f4d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 830 | `#f3f5f9` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 831 | `#1c4a3c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 832 | `#f2f7f4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 833 | `#efedea` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 834 | `#2a2a2b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 835 | `#18181a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 836 | `#f5f5f4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 837 | `#f5f4f2` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 838 | `#1f1a18` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 839 | `#6d6663` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 840 | `#f4f4f3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 841 | `#a3a3a1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 842 | `#0b0b0b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 843 | `rgba(255, 255, 255, .18)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 844 | `rgba(255, 255, 255, .04)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 845 | `#1b1b1b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 846 | `rgba(38, 38, 38, .84)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 847 | `rgba(31, 26, 24, .15)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 848 | `rgba(20, 8, 4, .24)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 849 | `rgba(20, 8, 4, .18)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 850 | `rgba(31, 26, 24, .13)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 851 | `rgba(31, 26, 24, .03)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 852 | `#111` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 853 | `rgba(255, 255, 255, .02)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 858 | `rgba(0, 0, 0, .46)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 859 | `rgba(0, 0, 0, .42)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 860 | `rgba(0, 0, 0, .4)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 861 | `rgba(0, 0, 0, .32)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 862 | `rgba(14, 14, 14, .78)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 864 | `rgba(255, 255, 255, .58)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 865 | `rgba(0, 0, 0, .16)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 866 | `rgba(14, 14, 14, .56)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 867 | `rgba(120, 120, 120, .14)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 875 | `rgba(0, 0, 0, .58)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 876 | `rgba(38, 38, 38, .82)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 877 | `rgba(22, 22, 22, .86)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 878 | `#f7f7f6` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 879 | `#c4c4c2` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 880 | `rgba(30, 30, 30, .8)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 881 | `rgba(255, 255, 255, .09)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 882 | `rgba(36, 36, 36, .84)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 883 | `#202020` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 892 | `#fcfcfb` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 898 | `#c3c5c8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 899 | `#d9dbde` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 900 | `#e4cfac` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 901 | `#e6bba8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 902 | `#dcb56a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 903 | `#cdbf9f` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 904 | `#c6d8e5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 905 | `#3b3e43` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 906 | `#22355a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 907 | `#1d4d3f` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 908 | `rgba(0, 0, 0, .07)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 909 | `#fcfbf9` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 910 | `#eeece8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 911 | `#2b2b2c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 912 | `#17171a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 913 | `rgba(255, 228, 236, .35)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 914 | `rgba(214, 236, 255, .3)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 915 | `rgba(255, 246, 214, .3)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 916 | `rgba(20, 8, 4, .12)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 917 | `rgba(255, 255, 255, .26)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 918 | `rgba(31, 26, 24, .2)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 921 | `#a2a5a9` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 922 | `#3a1626` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 923 | `#f6efdc` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 924 | `rgba(128, 128, 128, .22)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 925 | `rgba(128, 128, 128, .36)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 926 | `rgba(8, 8, 9, .52)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 927 | `#1c1715` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 928 | `rgba(31,26,24,.18)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 929 | `#fff0b8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 930 | `#fbe7ad` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 931 | `#ffe0a8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 932 | `#e7e5e1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 933 | `rgba(255,255,255,.14)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 935 | `#eab308` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 937 | `#fef9c3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 938 | `#ca8a04` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 985 | `#2f6bff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 986 | `#f6ead7` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 987 | `#c2ab8b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 988 | `#1a1009` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 989 | `#24170d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 990 | `rgba(233,211,168,.1)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 991 | `#302014` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 992 | `rgba(233,211,168,.08)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 993 | `rgba(233,211,168,.14)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 994 | `#efe2cb` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 995 | `#ad977a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 996 | `#040302` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 997 | `#0a0806` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 998 | `rgba(217,191,140,.08)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 999 | `#12100c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1000 | `rgba(217,191,140,.06)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1001 | `rgba(217,191,140,.12)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1003 | `#241d16` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1004 | `rgba(217,191,140,.1)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1005 | `rgba(217,191,140,0)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1006 | `rgba(217,191,140,.14)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1007 | `rgba(26,22,17,.84)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1008 | `#16120e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1009 | `#0e0b08` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1010 | `#1a1611` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1012 | `#D9B04A` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1013 | `#140e04` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1014 | `#C9CACD` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1015 | `#111111` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1016 | `#C3CCD9` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1017 | `#141416` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1018 | `#ECEDF0` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1028 | `#713f12` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1031 | `#854d0e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1032 | `#bc0022` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1033 | `#15803d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1034 | `#4ade80` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1035 | `#e9e7e4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1037 | `#1f1512` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1038 | `#2a1d19` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1039 | `rgba(255, 225, 205, .14)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1040 | `#e4e5e7` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1041 | `#f8f8f9` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1042 | `#e9eaec` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1043 | `#d8d9dc` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1045 | `#e2c9b2` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1046 | `#f1dcca` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1047 | `#fff4ea` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1048 | `#f6dacd` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1049 | `#e6c8b4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1050 | `#d6b9a2` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1051 | `rgba(255, 250, 244, .85)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1052 | `rgba(20, 8, 4, .22)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1054 | `#6b4a3e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1055 | `#3a2822` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1056 | `rgba(255, 222, 200, .1)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1057 | `#3b2a25` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1058 | `rgba(255, 228, 208, .16)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1061 | `rgba(255, 255, 255, .65)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1063 | `rgba(255, 255, 255, .46)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1064 | `rgba(31, 26, 24, .22)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1070 | `rgba(255, 255, 255, .82)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1072 | `#2b211e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1075 | `rgba(20, 8, 4, .1)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1079 | `rgba(255, 255, 255, .86)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1080 | `#0d3f9c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1086 | `#f4f3f0` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1087 | `#171717` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1089 | `#525252` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1090 | `#737373` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1093 | `#ddd` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1096 | `#8b8066` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1098 | `#00000008` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1100 | `#a1a1a1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1101 | `#dcc69c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1102 | `#242424` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1103 | `#121212` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1104 | `#c5c5c5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1105 | `#999` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1107 | `#d6bb80` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1108 | `#16120b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1109 | `#4b3a1d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1113 | `#222` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1114 | `#efefef` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1115 | `#282828` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1116 | `#888` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1117 | `#e2c489` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1118 | `#191919` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1119 | `#666` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1120 | `#131313` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1121 | `#cdbb8c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1123 | `#363636` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1125 | `#2c2c2c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1126 | `#252525` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1127 | `#000b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1128 | `#0004` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1129 | `#aaa` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1130 | `#e5e5e5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1131 | `#0002` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1133 | `#0808081a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1134 | `#08080833` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1135 | `#F4F7F7` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1136 | `#FAFBFB` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1137 | `#FFFFFF` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1138 | `#DCEAEA` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1139 | `#100C06` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1140 | `#130E08` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1141 | `#16110A` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1142 | `#E9E0D1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1143 | `#101010` | có token cùng giá trị nhưng khác vai trò (foreground): vp-color-component-reference-revolut-preview-canvas, vp-color-component-vinclub-appearance-noir-sheet, vp-color-component-vinclub-layout-preview-dial-surface |
| 1144 | `#141313` | không có token foreground nào cùng giá trị |
| 1145 | `#181717` | không có token foreground nào cùng giá trị |
| 1146 | `#F4F2F2` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1147 | `#F5E8CA` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1148 | `#F8EDD5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1149 | `#FBF3E2` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1150 | `#D9D9DB` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1151 | `#F5E6C3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1152 | `#F2A96A` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1185 | `rgba(38, 38, 38, .72)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1189 | `#ff2d78` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1192 | `#ff5a2e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1194 | `#2fe0b0` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1201 | `#fffaf0` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1202 | `#ffb04a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1203 | `#ff4f7a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1204 | `#3d7bff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1205 | `#8b5cf6` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1208 | `#9ab8ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1209 | `#ffd2a8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1210 | `#ffb3cf` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1212 | `rgba(209, 212, 219, .92)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1213 | `#abb0ba` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1215 | `rgba(43, 43, 46, .94)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1216 | `#6b6b6b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1217 | `#464646` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1219 | `#0a84ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1222 | `#d9b06f` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1242 | `rgba(0,0,0,.28)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1243 | `rgba(0,0,0,.18)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1244 | `#911c2a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1245 | `#111d35` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1246 | `#caa973` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1247 | `#f3f8ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1248 | `#fefbe1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1249 | `#f4f8ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1250 | `#fef9d6` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1251 | `#141a2b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1252 | `#1c1710` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1254 | `#2a1418` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1255 | `#ff8a9a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1256 | `rgba(255,138,154,.28)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1257 | `#26262a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1258 | `#2a2216` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1259 | `rgba(255,255,255,.64)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1260 | `#E6D7B8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1261 | `rgba(20,14,4,.18)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1262 | `rgba(236,237,240,.2)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1264 | `rgba(0,0,0,.10)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1265 | `#ffd33f` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1266 | `#fff0a6` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1267 | `#ee91cc` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1268 | `#a293ee` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1269 | `#73ddcd` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1270 | `#efd79d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1271 | `#f17d8c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1272 | `#f3ad71` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1273 | `#f2de8c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1274 | `#86d8b8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1275 | `#7abfe9` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1276 | `#9c9ee4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1277 | `#d59bdf` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1278 | `#e9e5f0` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1279 | `#d9c18a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1280 | `#dfc794` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1281 | `#fff0cc` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1282 | `#9a692b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1283 | `#323a43` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1284 | `#080910` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1285 | `#10121c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1286 | `#eff0f5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1287 | `#ecf8ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1288 | `#60e5f2` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1289 | `#a38bff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1290 | `#ff977f` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1291 | `#7f8aab` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1292 | `#dce1f4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1307 | `#FFFFFF` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 1308 | `#E8F0F5` | không có token foreground nào cùng giá trị |
| 1309 | `#CFDEE8` | không có token foreground nào cùng giá trị |
| 1310 | `#F0F7FF` | không có token foreground nào cùng giá trị |
| 1311 | `#E3EFF8` | không có token foreground nào cùng giá trị |
| 1321 | `rgb(255 255 255 / 16%)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1322 | `rgb(8 8 8 / 18%)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1323 | `#242424` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1323 | `#0c0c0c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1324 | `#3b3832` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1324 | `#24211c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1325 | `#e2c489` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1326 | `rgb(50 49 46 / 78%)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1326 | `rgb(20 20 19 / 92%)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1330 | `#0d0d0d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1331 | `#2dccd3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1338 | `#eee` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1339 | `#828b8c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1340 | `#ef4444` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1341 | `#404040` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1344 | `#24242499` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1346 | `#f1f1f1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1355 | `#fff5c4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1356 | `#b59548` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1357 | `#eee0b1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1358 | `#827041` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1359 | `#fff5d2` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1360 | `#456924` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1361 | `#98c743` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1362 | `#e7ffb8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1363 | `#afdf5a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1364 | `#78b677` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1365 | `#dbffb0` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1366 | `#8fbd35` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1367 | `#b4d96b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1368 | `#20201e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1369 | `#4c4b47` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1370 | `#d2cec0` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1371 | `#55534d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1372 | `#181818` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1373 | `#b4d18b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1374 | `#eee0a9` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1375 | `#b49c5c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1376 | `#f0e2af` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1377 | `#d4c79c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1378 | `#a79a75` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1379 | `#e2d6ae` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1380 | `#171513` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1381 | `#5b5142` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1382 | `#c1b59d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1383 | `#3a332a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1384 | `#11100f` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1386 | `#77613a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1387 | `#b69c60` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1388 | `#f0dda6` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1389 | `#8c7346` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1390 | `#9b8456` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1391 | `rgb(0 0 0/0)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1392 | `rgb(0 0 0/.1)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1401 | `#fff4cc` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1402 | `rgb(255 233 165 / .5)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1403 | `rgb(255 232 163 / .13)` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |

### app/dls-bridge.css (363)
| dòng | giá trị | lý do |
|---|---|---|
| 13 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 14 | `#262626` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 15 | `#737373` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 16 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 17 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 18 | `#00b182` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 19 | `#1e3a8a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 20 | `#77520e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 21 | `#9b231b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 22 | `#296b4d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 23 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 24 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 25 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 26 | `#fdfdfd` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 27 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 28 | `#fafafa` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 29 | `#f3f3f3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 30 | `#e5e5e5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 31 | `#1f1f1f` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 32 | `#1f1f1f0d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 33 | `#00b182` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 34 | `#00b1820d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 35 | `#121212` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 36 | `#2b7fff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 37 | `#155dfc` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 38 | `#f59e0b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 39 | `#9b231b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 40 | `#296b4d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 41 | `#fafafa` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 42 | `#eff6ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 43 | `#fff4dd` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 44 | `#fff2ec` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 45 | `#f1f8ea` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 46 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 47 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 48 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 49 | `#26262699` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 50 | `#ffffff99` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 51 | `#0a0a0a0d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 52 | `#a1a1a1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 53 | `#e5e5e5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 54 | `#f5f5f5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 55 | `#fafafa` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 56 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 57 | `#121212` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 58 | `#00b182` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 59 | `#06b6d4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 60 | `#eab308` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 61 | `#9b231b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 62 | `#296b4d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 63 | `#84cc16` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 64 | `#6366f1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 65 | `#f43f5e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 66 | `#06b6d4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 67 | `#00dda3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 68 | `#a855f7` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 69 | `#f97316` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 70 | `#14b8a6` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 71 | `#eab308` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 72 | `#d946ef` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 73 | `#2b7fff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 74 | `#f7fee7` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 75 | `#eef2ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 76 | `#fff1f2` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 77 | `#ecfeff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 78 | `#e5fcf6` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 79 | `#eef2ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 80 | `#fff7ed` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 81 | `#f0fdfa` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 82 | `#fefce8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 83 | `#fdf4ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 84 | `#eff6ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 85 | `#ecfeff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 86 | `#a1a1a1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 87 | `#e5e5e5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 88 | `#f5f5f5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 89 | `#262626` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 90 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 91 | `#f3f3f3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 92 | `#0a0a0a0d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 93 | `#ffffff00` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 94 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 95 | `#00000000` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 96 | `#00000000` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 97 | `#00000000` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 98 | `#00000000` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 99 | `#376052` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 100 | `#080808cc` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 101 | `#ffffff29` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 102 | `#ffffff59` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 103 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 104 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 105 | `#00b182` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 106 | `#edbb62` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 107 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 108 | `#f9b2bf` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 109 | `#737373` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 110 | `#737373` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 111 | `#0a0a0a0d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 112 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 113 | `#e5e5e5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 114 | `#edbb62` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 115 | `#2b2118` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 116 | `#1e3a8a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 117 | `#100f0c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 118 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 119 | `#100f0c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 120 | `#2c2418` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 121 | `#080807` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 122 | `#54452a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 123 | `#c9a45c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 124 | `#14100a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 125 | `#5c4419` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 126 | `#0b0906` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 127 | `#c99636` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 128 | `#ed1c24` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 129 | `#00854a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 130 | `#d4a42b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 131 | `#006bad` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 132 | `#e21f3d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 133 | `#f7941d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 466 | `#ececec` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 467 | `#c4c4c4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 468 | `#a1a1a1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 469 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 470 | `#fdfdfd` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 471 | `#00dda3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 472 | `#60a5fa` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 473 | `#e4cf9a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 474 | `#f4b4a4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 475 | `#b3d8a9` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 476 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 477 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 478 | `#0f0f0f` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 479 | `#121212` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 480 | `#171717` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 481 | `#1c1c1c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 482 | `#262626` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 483 | `#2e2e2e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 484 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 485 | `#fdfdfd0d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 486 | `#33e4b5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 487 | `#33e4b50d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 488 | `#fdfdfd` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 489 | `#4c94f8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 490 | `#2b7fff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 491 | `#fbbf24` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 492 | `#f4b4a4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 493 | `#b3d8a9` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 494 | `#171717` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 495 | `#162456` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 496 | `#40311d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 497 | `#49251f` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 498 | `#253525` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 499 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 500 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 501 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 502 | `#00000066` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 503 | `#1e1e1e99` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 504 | `#ffffff1a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 505 | `#404040` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 506 | `#262626` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 507 | `#171717` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 508 | `#121212` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 509 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 510 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 511 | `#33e4b5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 512 | `#22d3ee` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 513 | `#facc15` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 514 | `#f4b4a4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 515 | `#b3d8a9` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 516 | `#84cc16` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 517 | `#6366f1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 518 | `#f43f5e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 519 | `#06b6d4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 520 | `#00dda3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 521 | `#a855f7` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 522 | `#f97316` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 523 | `#14b8a6` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 524 | `#eab308` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 525 | `#d946ef` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 526 | `#2b7fff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 527 | `#1a2e05` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 528 | `#1e1b4b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 529 | `#4c0519` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 530 | `#053345` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 531 | `#001610` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 532 | `#3b0764` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 533 | `#431407` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 534 | `#042f2e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 535 | `#422006` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 536 | `#4a044e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 537 | `#162456` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 538 | `#162456` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 539 | `#737373` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 540 | `#525252` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 541 | `#343434` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 542 | `#343434` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 543 | `#171717` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 544 | `#171717` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 545 | `#ffffff1a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 546 | `#00000000` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 547 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 548 | `#ffffff00` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 549 | `#ffffff00` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 550 | `#ffffff00` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 551 | `#ffffff00` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 552 | `#679183` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 553 | `#000000cc` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 554 | `#ffffff1a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 555 | `#ffffff3d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 556 | `#ececec` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 557 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 558 | `#00dda3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 559 | `#edbb62` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 560 | `#ececec` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 561 | `#5e0011` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 562 | `#a1a1a1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 563 | `#a1a1a1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 564 | `#ffffff1a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 565 | `#ececec` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 566 | `#262626` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 567 | `#edbb62` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 568 | `#2b2118` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 569 | `#93b4f0` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 570 | `#100f0c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 571 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 572 | `#100f0c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 573 | `#2c2418` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 574 | `#080807` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 575 | `#54452a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 576 | `#c9a45c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 577 | `#14100a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 578 | `#5c4419` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 579 | `#0b0906` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 580 | `#c99636` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 581 | `#ed1c24` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 582 | `#00854a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 583 | `#d4a42b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 584 | `#006bad` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 585 | `#e21f3d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 586 | `#f7941d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 785 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 786 | `#262626` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 787 | `#828b8c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 788 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 789 | `#2dccd3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 790 | `#1d858b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 791 | `#155dfc` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 792 | `#8b6f1d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 793 | `#d3492d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 794 | `#29bd4e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 795 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 796 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 797 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 798 | `#fdfdfd` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 799 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 800 | `#f5f6f7` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 801 | `#eef1f2` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 802 | `#e5e5e5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 803 | `#2dccd3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 804 | `#2dccd30d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 805 | `#2dccd3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 806 | `#2dccd30d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 807 | `#1d858b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 808 | `#2b7fff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 809 | `#155dfc` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 810 | `#d2a92d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 811 | `#d3492d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 812 | `#29bd4e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 813 | `#edfafb` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 814 | `#eff6ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 815 | `#fbf8ed` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 816 | `#fbf2ee` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 817 | `#eefbf2` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 818 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 819 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 820 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 821 | `#26262699` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 822 | `#ffffff99` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 823 | `#0a0a0a0d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 824 | `#d0d9d9` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 825 | `#eef1f2` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 826 | `#f5f6f7` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 827 | `#f5f6f7` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 828 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 829 | `#2dccd3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 830 | `#2dccd3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 831 | `#06b6d4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 832 | `#d2a92d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 833 | `#d3492d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 834 | `#29bd4e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 835 | `#84cc16` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 836 | `#6366f1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 837 | `#f43f5e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 838 | `#06b6d4` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 839 | `#00dda3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 840 | `#a855f7` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 841 | `#f97316` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 842 | `#14b8a6` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 843 | `#eab308` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 844 | `#d946ef` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 845 | `#2b7fff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 846 | `#f7fee7` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 847 | `#eef2ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 848 | `#fff1f2` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 849 | `#ecfeff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 850 | `#e5fcf6` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 851 | `#eef2ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 852 | `#fff7ed` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 853 | `#f0fdfa` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 854 | `#fefce8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 855 | `#fdf4ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 856 | `#eff6ff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 857 | `#ecfeff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 858 | `#a1aaab` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 859 | `#e5e5e5` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 860 | `#f5f6f7` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 861 | `#262626` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 862 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 863 | `#eef1f2` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 864 | `#0a0a0a0d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 865 | `#ffffff00` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 866 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 867 | `#00000008` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 868 | `#ffffff1f` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 869 | `#00000021` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 870 | `#00000021` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 871 | `#2dccd3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 872 | `#080808cc` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 873 | `#ffffff29` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 874 | `#ffffff59` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 875 | `#0a0c11` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 876 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 877 | `#29bd4e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 878 | `#1d858b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 879 | `#3a3f40` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 880 | `#eeb9af` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 881 | `#828b8c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 882 | `#828b8c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 883 | `#0a0a0a0d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 884 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 885 | `#2dccd3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 886 | `#2dccd3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 887 | `#ffffff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 888 | `#1d858b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 889 | `#9fe2d8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 890 | `#080808` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 891 | `#d3f5f0` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 892 | `#a6e6de` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 893 | `#a6e6de` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 894 | `#a6e6de` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 895 | `#a6e6de` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 896 | `#041a1c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 897 | `#0f4a4e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 898 | `#021012` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 899 | `#2dccd3` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 900 | `#ed1c24` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 901 | `#00854a` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 902 | `#d4a42b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 903 | `#006bad` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 904 | `#e21f3d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 905 | `#f7941d` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |

### app/(vinpay)/ui-templates/sumeria/vsp/wallet-schemes.ts (127)
| dòng | giá trị | lý do |
|---|---|---|
| 13 | `var(--vp-palette-grey-1000)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 14 | `var(--vp-palette-wallet-scheme-silver)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 14 | `var(--vp-palette-wallet-scheme-silver-stop-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 14 | `var(--vp-palette-wallet-scheme-silver-stop-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 15 | `var(--vp-palette-grey-0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 15 | `var(--vp-palette-wallet-earning-ivory-base)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 15 | `var(--vp-palette-wallet-earning-ivory-highlight)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 15 | `var(--vp-palette-wallet-earning-ivory-shade)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 16 | `var(--vp-palette-wallet-earning-noir-gold-edge)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 16 | `var(--vp-palette-wallet-earning-noir-gold-shade)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 16 | `var(--vp-palette-wallet-earning-noir-gold-glint)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 16 | `var(--vp-palette-wallet-earning-noir-gold-rim)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 17 | `var(--vp-palette-wallet-scheme-graphite)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 17 | `var(--vp-palette-wallet-scheme-graphite-stop-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 17 | `var(--vp-palette-wallet-scheme-graphite-stop-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 23 | `var(--vp-palette-ui-foundation-reserve-hero-end)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 23 | `var(--vp-palette-wallet-scheme-l1-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 23 | `var(--vp-palette-ui-foundation-decor-sand-subtle)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 24 | `var(--vp-palette-wallet-scheme-l2-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 24 | `var(--vp-palette-wallet-scheme-l2-page-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 24 | `var(--vp-palette-wallet-scheme-l2-page-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 24 | `var(--vp-palette-wallet-scheme-l2-main)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 24 | `var(--vp-palette-wallet-scheme-l2-main-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 24 | `var(--vp-palette-wallet-scheme-l2-earn)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 24 | `var(--vp-palette-wallet-scheme-l2-earn-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 25 | `var(--vp-palette-vinclub-tet-brand-foreground-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 25 | `var(--vp-palette-wallet-scheme-l3-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 25 | `var(--vp-palette-wallet-scheme-l3-page-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 25 | `var(--vp-palette-wallet-scheme-l3-main)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 25 | `var(--vp-palette-wallet-scheme-l3-main-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 25 | `var(--vp-palette-wallet-scheme-l3-earn)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 25 | `var(--vp-palette-wallet-scheme-l3-earn-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 26 | `var(--vp-palette-wallet-scheme-l4-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 26 | `var(--vp-palette-promo-walk-milestone-surface)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 26 | `var(--vp-palette-wallet-scheme-l4-page-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 26 | `var(--vp-palette-wallet-scheme-l4-main)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 26 | `var(--vp-palette-wallet-scheme-l4-main-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 26 | `var(--vp-palette-wallet-scheme-l4-earn)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 26 | `var(--vp-palette-wallet-scheme-l4-earn-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 27 | `var(--vp-palette-wallet-scheme-l5-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 27 | `var(--vp-palette-wallet-scheme-l5-page-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 27 | `var(--vp-palette-wallet-scheme-l5-page-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 27 | `var(--vp-palette-wallet-scheme-l5-main)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 27 | `var(--vp-palette-wallet-scheme-l5-main-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 27 | `var(--vp-palette-wallet-scheme-l5-earn)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 27 | `var(--vp-palette-wallet-scheme-l5-earn-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 28 | `var(--vp-palette-wallet-scheme-l6-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 28 | `var(--vp-palette-wallet-scheme-l6-page-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 28 | `var(--vp-palette-wallet-scheme-l6-page-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 28 | `var(--vp-palette-wallet-scheme-bg)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 29 | `var(--vp-palette-wallet-scheme-l6-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 29 | `var(--vp-palette-wallet-scheme-l6-page-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 29 | `var(--vp-palette-wallet-scheme-l6-page-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 29 | `var(--vp-palette-wallet-scheme-bg)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 30 | `var(--vp-palette-wallet-scheme-l8-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 30 | `var(--vp-palette-wallet-scheme-l8-page-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 30 | `var(--vp-palette-wallet-scheme-l8-page-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 30 | `var(--vp-palette-ui-foundation-overlay-evaluated)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 31 | `var(--vp-palette-wallet-scheme-l9-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 31 | `var(--vp-palette-wallet-scheme-l9-page-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 31 | `var(--vp-palette-wallet-scheme-l9-page-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 31 | `var(--vp-palette-wallet-scheme-l9-main)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 31 | `var(--vp-palette-wallet-scheme-l9-main-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 31 | `var(--vp-palette-wallet-scheme-l9-earn)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 31 | `var(--vp-palette-wallet-scheme-l9-earn-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 32 | `var(--vp-palette-wallet-scheme-l10-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 32 | `var(--vp-palette-wallet-scheme-l10-page-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 32 | `var(--vp-palette-wallet-scheme-l10-page-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 32 | `var(--vp-palette-wallet-scheme-l10-main)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 32 | `var(--vp-palette-wallet-scheme-l10-main-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 32 | `var(--vp-palette-wallet-scheme-l10-earn)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 32 | `var(--vp-palette-wallet-scheme-l10-earn-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 34 | `var(--vp-palette-wallet-scheme-d1-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 34 | `var(--vp-palette-wallet-scheme-d1-page-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 34 | `var(--vp-palette-reference-phantom-shortcut-ink)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 34 | `var(--vp-palette-ui-foundation-glass)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 35 | `var(--vp-palette-wallet-scheme-d2-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 35 | `var(--vp-palette-reference-revolut-art-18)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 35 | `var(--vp-palette-reference-phantom-shortcut-ink)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 35 | `var(--vp-palette-wallet-scheme-d2-earn)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 35 | `var(--vp-palette-wallet-fold-flap)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 36 | `var(--vp-palette-wallet-scheme-d3-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 36 | `var(--vp-palette-wallet-scheme-d3-page-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 36 | `var(--vp-palette-wallet-scheme-d3-page-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 36 | `var(--vp-palette-wallet-scheme-d3-main)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 36 | `var(--vp-palette-wallet-scheme-d3-main-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 36 | `var(--vp-palette-wallet-scheme-l4-earn)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 36 | `var(--vp-palette-wallet-scheme-d3-earn)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 37 | `var(--vp-palette-wallet-scheme-d4-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 37 | `var(--vp-palette-wallet-scheme-d4-page-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 37 | `var(--vp-palette-wallet-scheme-d4-page-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 37 | `var(--vp-palette-wallet-scheme-l3-main)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 37 | `var(--vp-palette-wallet-scheme-l3-main-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 37 | `var(--vp-palette-wallet-scheme-l3-earn)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 37 | `var(--vp-palette-wallet-scheme-d4-earn)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 38 | `var(--vp-palette-wallet-scheme-d5-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 38 | `var(--vp-palette-wallet-scheme-d5-page-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 38 | `var(--vp-palette-wallet-scheme-d5-page-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 38 | `var(--vp-palette-wallet-scheme-l2-main)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 38 | `var(--vp-palette-wallet-scheme-d5-main)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 38 | `var(--vp-palette-wallet-scheme-l2-earn)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 38 | `var(--vp-palette-wallet-scheme-d5-earn)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 39 | `var(--vp-palette-wallet-scheme-d6-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 39 | `var(--vp-palette-wallet-scheme-d6-page-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 39 | `var(--vp-palette-wallet-scheme-d6-page-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 39 | `var(--vp-palette-wallet-scheme-l5-main)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 39 | `var(--vp-palette-wallet-scheme-d6-main)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 39 | `var(--vp-palette-wallet-scheme-l5-earn)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 39 | `var(--vp-palette-wallet-scheme-d6-earn)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 40 | `var(--vp-palette-wallet-scheme-d7-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 40 | `var(--vp-palette-wallet-scheme-d7-page-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 40 | `var(--vp-palette-reference-phantom-shortcut-ink)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 41 | `var(--vp-palette-wallet-scheme-d8-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 41 | `var(--vp-palette-wallet-scheme-d8-page-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 41 | `var(--vp-palette-wallet-scheme-d8-page-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 41 | `var(--vp-palette-wallet-scheme-l9-main)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 41 | `var(--vp-palette-wallet-scheme-d8-main)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 41 | `var(--vp-palette-wallet-scheme-l9-earn)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 41 | `var(--vp-palette-wallet-scheme-d8-earn)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 42 | `var(--vp-palette-wallet-scheme-d9-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 42 | `var(--vp-palette-wallet-scheme-d9-page-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 42 | `var(--vp-palette-wallet-scheme-d9-page-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 42 | `var(--vp-palette-wallet-scheme-d9-main)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 42 | `var(--vp-palette-wallet-scheme-d9-main-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 42 | `var(--vp-palette-wallet-scheme-d9-earn)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 42 | `var(--vp-palette-wallet-scheme-d9-earn-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 45 | `var(--vp-palette-ui-foundation-outline-subtle)` | TS/TSX (dữ liệu/canvas) — không tự nối |

### app/(vinpay)/ui-templates/sumeria/vsp/bg-png.ts (108)
| dòng | giá trị | lý do |
|---|---|---|
| 21 | `#070707` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 21 | `#f4f1ec` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 26 | `rgba(255,255,255,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 26 | `rgba(255,255,255,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 39 | `rgba(255,235,200,.06)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 39 | `rgba(255,255,255,.6)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 39 | `rgba(255,255,255,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 44 | `rgba(0,0,0,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 44 | `rgba(13,12,11,.85)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 44 | `rgba(244,241,236,.85)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 46 | `#17120c` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 46 | `#f1e6d2` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 47 | `rgba(120,90,50,.0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 47 | `rgba(255,255,255,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 47 | `rgba(170,130,70,.35)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 47 | `rgba(255,255,255,.75)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 47 | `rgba(90,66,36,.1)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 47 | `rgba(214,188,140,.35)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 47 | `rgba(150,115,60,.25)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 47 | `rgba(255,255,255,.5)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 47 | `rgba(0,0,0,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 49 | `rgba(0,0,0,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 49 | `#070707` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 49 | `#f5f3ef` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 54 | `rgba(0,0,0,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 54 | `#080707` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 54 | `#f4f1ec` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 56 | `#3a2a1c` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 56 | `#f2dcc0` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 56 | `#14110e` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 56 | `#f6f2ec` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 56 | `#121820` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 56 | `#e3e9f1` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 62 | `rgba(0,0,0,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 62 | `#070707` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 62 | `#f4f1ec` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 64 | `#1a140e` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 64 | `#140f0b` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 64 | `#0f0c09` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 64 | `#0b0908` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 64 | `#efe0c6` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 64 | `#f3e8d6` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 64 | `#f6efe3` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 64 | `#f7f3ec` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 65 | `#070707` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 65 | `#f4f1ec` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 66 | `rgba(214,180,120,.12)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 66 | `rgba(255,255,255,.8)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 72 | `rgba(0,0,0,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 72 | `#070707` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 72 | `#f4f1ec` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 76 | `rgba(214,180,120,.07)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 76 | `rgba(140,120,92,.09)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 76 | `rgba(255,230,190,.08)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 76 | `rgba(255,255,255,.75)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 76 | `rgba(255,255,255,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 78 | `rgba(255,255,255,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 78 | `rgba(255,255,255,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 80 | `#2a1d1f` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 80 | `#efe2e2` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 80 | `#120c0d` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 80 | `#f3ecea` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 80 | `#070707` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 80 | `#f4f1ec` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 89 | `var(--vp-palette-wallet-scheme-d1-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 89 | `var(--vp-palette-wallet-scheme-d1-page-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 89 | `var(--vp-palette-reference-phantom-shortcut-ink)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 89 | `var(--vp-palette-reference-phantom-shortcut-ink)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 89 | `var(--vp-palette-ui-foundation-reserve-hero-end)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 89 | `var(--vp-palette-wallet-scheme-l1-page)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 89 | `var(--vp-palette-ui-foundation-decor-sand-subtle)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 89 | `var(--vp-palette-ui-foundation-decor-sand-subtle)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 90 | `var(--vp-palette-wallet-background-warm)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 90 | `var(--vp-palette-wallet-scene-tint-4)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 90 | `var(--vp-palette-wallet-scene-tint-4)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 90 | `var(--vp-palette-wallet-background-warm-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 90 | `var(--vp-palette-wallet-background-warm-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 90 | `var(--vp-palette-wallet-background-warm-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 91 | `var(--vp-palette-wallet-scene-tint)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 91 | `var(--vp-palette-wallet-scene-tint-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 91 | `var(--vp-palette-wallet-scene-tint-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 91 | `var(--vp-palette-wallet-scene-tint-4)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 91 | `var(--vp-palette-wallet-scene-tint-5)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 91 | `var(--vp-palette-wallet-scene-tint-6)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 91 | `var(--vp-palette-wallet-scene-tint-7)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 91 | `var(--vp-palette-wallet-scene-tint-8)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 95 | `var(--vp-palette-wallet-background-dawn)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 95 | `var(--vp-palette-wallet-background-dawn-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 95 | `var(--vp-palette-wallet-scene-tint-4)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 95 | `var(--vp-palette-wallet-background-dawn-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 95 | `var(--vp-palette-wallet-background-dawn-4)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 95 | `var(--vp-palette-vinclub-wallet-preview-ivory-shell-end)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 96 | `var(--vp-palette-wallet-background-mist)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 96 | `var(--vp-palette-wallet-background-mist-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 96 | `var(--vp-palette-wallet-scene-tint-4)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 96 | `var(--vp-palette-wallet-background-mist-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 96 | `var(--vp-palette-vinclub-membership-tier-silver-highlight)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 96 | `var(--vp-palette-vinclub-wallet-preview-ivory-shell-end)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 97 | `var(--vp-palette-wallet-scene-tint-9)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 97 | `var(--vp-palette-wallet-scene-tint-10)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 97 | `var(--vp-palette-wallet-scene-tint-4)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 97 | `var(--vp-palette-wallet-scene-tint-11)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 97 | `var(--vp-palette-vinclub-rank-ink)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 97 | `var(--vp-palette-vinclub-wallet-preview-ivory-shell-end)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 112 | `var(--vp-palette-wallet-background-photo)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 112 | `var(--vp-palette-wallet-background-photo)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 112 | `var(--vp-palette-vinclub-gold)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 112 | `var(--vp-palette-vinclub-gold)` | TS/TSX (dữ liệu/canvas) — không tự nối |

### app/(vinpay)/globals.css (95)
| dòng | giá trị | lý do |
|---|---|---|
| 363 | `#262626` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 363 | `#a1a1a1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 529 | `var(--vp-palette-rose-50)` | có token cùng giá trị nhưng khác vai trò (background): vp-color-decor-background-rose-subtle, vp-color-component-sonner-error-surface |
| 530 | `var(--vp-palette-grey-1000)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-primary, vp-color-foreground-inverse-strong, vp-color-foreground-black, vp-color-foreground-native |
| 645 | `var(--vp-palette-ui-foundation-card-accent)` | không có token background nào cùng giá trị |
| 646 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 739 | `var(--vp-palette-gsm-cyan-25)` | không có token background nào cùng giá trị |
| 740 | `var(--vp-palette-gsm-grey-100)` | không có token foreground nào cùng giá trị |
| 790 | `var(--vp-palette-ui-foundation-btn-border-color)` | không có token border nào cùng giá trị |
| 918 | `var(--vp-palette-gsm-grey-0)` | có token cùng giá trị nhưng khác vai trò (background): vp-color-component-earn-dashboard-nav-fade, vp-color-button-outlined-disabled-background |
| 935 | `var(--vp-palette-ui-foundation-earn-chart-bg)` | không có token background nào cùng giá trị |
| 989 | `var(--vp-palette-ui-foundation-background)` | không có token background nào cùng giá trị |
| 990 | `var(--vp-palette-ui-foundation-background-muted)` | không có token background nào cùng giá trị |
| 992 | `var(--vp-palette-ui-foundation-foreground)` | không có token foreground nào cùng giá trị |
| 993 | `var(--vp-palette-ui-foundation-foreground-secondary)` | không có token foreground nào cùng giá trị |
| 994 | `var(--vp-palette-ui-foundation-foreground-tertiary)` | không có token foreground nào cùng giá trị |
| 996 | `var(--vp-palette-ui-foundation-foreground-brand)` | không có token foreground nào cùng giá trị |
| 997 | `var(--vp-palette-ui-foundation-brand-foreground)` | không có token foreground nào cùng giá trị |
| 998 | `var(--vp-palette-ui-foundation-secondary)` | không có token background nào cùng giá trị |
| 1000 | `var(--vp-palette-ui-foundation-border)` | không có token border nào cùng giá trị |
| 1001 | `var(--vp-palette-ui-foundation-border)` | không có token border nào cùng giá trị |
| 1002 | `var(--vp-palette-ui-foundation-foreground-brand)` | không có token border nào cùng giá trị |
| 1003 | `var(--vp-palette-ui-foundation-disabled-bg)` | không có token background nào cùng giá trị |
| 1004 | `var(--vp-palette-ui-foundation-disabled-fg)` | không có token foreground nào cùng giá trị |
| 1006 | `var(--vp-palette-ui-foundation-foreground-success)` | không có token foreground nào cùng giá trị |
| 1008 | `var(--vp-palette-ui-foundation-brand-secondary)` | không có token foreground nào cùng giá trị |
| 1013 | `var(--vp-palette-ui-foundation-nl-ink)` | không có token foreground nào cùng giá trị |
| 1040 | `var(--vp-palette-wallet-receipt-paper)` | có token cùng giá trị nhưng khác vai trò (background): vp-color-component-wallet-receipt-paper |
| 1041 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò background cùng giá trị: vp-color-background-surface-primary, vp-color-background-surface-primary-elevated, vp-color-background-contextual-white, vp-color-background-contextual-overlay-evaluated |
| 1042 | `var(--vp-palette-ui-foundation-foreground-2)` | không có token foreground nào cùng giá trị |
| 1043 | `var(--vp-palette-ui-foundation-foreground-secondary-2)` | không có token foreground nào cùng giá trị |
| 1044 | `var(--vp-palette-ui-foundation-foreground-tertiary-2)` | không có token foreground nào cùng giá trị |
| 1047 | `var(--vp-palette-ui-foundation-foreground-2)` | không có token foreground nào cùng giá trị |
| 1048 | `var(--vp-palette-ui-foundation-foreground-brand-2)` | không có token foreground nào cùng giá trị |
| 1050 | `var(--vp-palette-ui-foundation-secondary-2)` | không có token background nào cùng giá trị |
| 1051 | `var(--vp-palette-ui-foundation-border-2)` | không có token border nào cùng giá trị |
| 1052 | `var(--vp-palette-ui-foundation-border-2)` | không có token border nào cùng giá trị |
| 1053 | `var(--vp-palette-ui-foundation-ring)` | không có token border nào cùng giá trị |
| 1054 | `var(--vp-palette-ui-foundation-disabled-bg-2)` | không có token background nào cùng giá trị |
| 1055 | `var(--vp-palette-ui-foundation-disabled-fg-2)` | không có token foreground nào cùng giá trị |
| 1056 | `var(--vp-palette-ui-foundation-foreground-success-2)` | không có token foreground nào cùng giá trị |
| 1059 | `var(--vp-palette-ui-foundation-foreground-warning)` | không có token foreground nào cùng giá trị |
| 1089 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò background cùng giá trị: vp-color-background-surface-primary, vp-color-background-surface-primary-elevated, vp-color-background-contextual-white, vp-color-background-contextual-overlay-evaluated |
| 1100 | `var(--vp-palette-ui-foundation-background-2)` | không có token background nào cùng giá trị |
| 1101 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò background cùng giá trị: vp-color-background-surface-primary, vp-color-background-surface-primary-elevated, vp-color-background-contextual-white, vp-color-background-contextual-overlay-evaluated |
| 1104 | `var(--vp-palette-ui-foundation-brand-foreground-2)` | không có token foreground nào cùng giá trị |
| 1105 | `var(--vp-palette-ui-foundation-brand-foreground-2)` | không có token foreground nào cùng giá trị |
| 1106 | `var(--vp-palette-ui-foundation-foreground-secondary-3)` | không có token foreground nào cùng giá trị |
| 1107 | `var(--vp-palette-ui-foundation-foreground-brand-3)` | không có token foreground nào cùng giá trị |
| 1114 | `var(--vp-palette-ui-foundation-background-3)` | không có token background nào cùng giá trị |
| 1115 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò background cùng giá trị: vp-color-background-surface-primary, vp-color-background-surface-primary-elevated, vp-color-background-contextual-white, vp-color-background-contextual-overlay-evaluated |
| 1118 | `var(--vp-palette-ui-foundation-brand-foreground-3)` | không có token foreground nào cùng giá trị |
| 1119 | `var(--vp-palette-ui-foundation-foreground-3)` | không có token foreground nào cùng giá trị |
| 1120 | `var(--vp-palette-ui-foundation-foreground-secondary-4)` | không có token foreground nào cùng giá trị |
| 1121 | `var(--vp-palette-ui-foundation-foreground-brand-4)` | không có token foreground nào cùng giá trị |
| 1136 | `var(--vp-palette-ui-foundation-background-4)` | không có token background nào cùng giá trị |
| 1137 | `var(--vp-palette-ui-foundation-background-muted-2)` | không có token background nào cùng giá trị |
| 1140 | `var(--vp-palette-ui-foundation-brand-foreground-4)` | không có token foreground nào cùng giá trị |
| 1141 | `var(--vp-palette-ui-foundation-brand-foreground-4)` | không có token foreground nào cùng giá trị |
| 1142 | `var(--vp-palette-ui-foundation-foreground-secondary-5)` | không có token foreground nào cùng giá trị |
| 1143 | `var(--vp-palette-ui-foundation-foreground-brand-5)` | không có token foreground nào cùng giá trị |
| 1161 | `var(--vp-palette-grey-50)` | nhiều token cùng vai trò background cùng giá trị: vp-color-background-surface-sub-primary, vp-color-background-contextual-brand-subtle-alt |
| 1163 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò background cùng giá trị: vp-color-background-surface-primary, vp-color-background-surface-primary-elevated, vp-color-background-contextual-white, vp-color-background-contextual-overlay-evaluated |
| 1165 | `var(--vp-palette-grey-900)` | có token cùng giá trị nhưng khác vai trò (foreground): vp-color-component-vinclub-preview-device-frame, vp-color-component-vinclub-preview-reset-ink |
| 1166 | `var(--vp-palette-ui-foundation-foreground-secondary-6)` | có token cùng giá trị nhưng khác vai trò (foreground): vp-color-component-vinclub-blocks-wu-rule-edge-neutral |
| 1172 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò background cùng giá trị: vp-color-background-surface-primary, vp-color-background-surface-primary-elevated, vp-color-background-contextual-white, vp-color-background-contextual-overlay-evaluated |
| 1174 | `var(--vp-palette-ui-foundation-foreground-4)` | không có token foreground nào cùng giá trị |
| 1175 | `var(--vp-palette-ui-foundation-foreground-secondary-7)` | không có token foreground nào cùng giá trị |
| 1177 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 1178 | `var(--vp-palette-ui-foundation-foreground-brand-6)` | không có token foreground nào cùng giá trị |
| 1184 | `var(--vp-palette-ui-foundation-dk-lock-icon)` | không có token foreground nào cùng giá trị |
| 1190 | `var(--vp-palette-ui-foundation-dk-ring)` | không có token border nào cùng giá trị |
| 1200 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò background cùng giá trị: vp-color-background-surface-primary, vp-color-background-surface-primary-elevated, vp-color-background-contextual-white, vp-color-background-contextual-overlay-evaluated |
| 1201 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò background cùng giá trị: vp-color-background-surface-primary, vp-color-background-surface-primary-elevated, vp-color-background-contextual-white, vp-color-background-contextual-overlay-evaluated |
| 1202 | `var(--vp-palette-ui-foundation-foreground-5)` | không có token foreground nào cùng giá trị |
| 1203 | `var(--vp-palette-ui-foundation-foreground-secondary-8)` | không có token foreground nào cùng giá trị |
| 1207 | `var(--vp-palette-ui-foundation-foreground-5)` | không có token foreground nào cùng giá trị |
| 1208 | `var(--vp-palette-ui-foundation-foreground-brand-7)` | không có token foreground nào cùng giá trị |
| 1209 | `var(--vp-palette-ui-foundation-secondary-5)` | không có token background nào cùng giá trị |
| 1214 | `var(--vp-palette-ui-foundation-ring-2)` | không có token border nào cùng giá trị |
| 1215 | `var(--vp-palette-ui-foundation-overlay-2)` | không có token background nào cùng giá trị |
| 1216 | `var(--vp-palette-ui-foundation-disabled-bg-3)` | không có token background nào cùng giá trị |
| 1217 | `var(--vp-palette-ui-foundation-disabled-fg-3)` | không có token foreground nào cùng giá trị |
| 1246 | `var(--vp-palette-ui-foundation-home-hero-ink)` | không có token foreground nào cùng giá trị |
| 1257 | `var(--vp-palette-ui-foundation-background-5)` | không có token background nào cùng giá trị |
| 1258 | `var(--vp-palette-ui-foundation-background-muted-3)` | không có token background nào cùng giá trị |
| 1259 | `var(--vp-palette-ui-foundation-foreground-6)` | không có token foreground nào cùng giá trị |
| 1260 | `var(--vp-palette-ui-foundation-foreground-secondary-9)` | không có token foreground nào cùng giá trị |
| 1264 | `var(--vp-palette-ui-foundation-brand-foreground-5)` | không có token foreground nào cùng giá trị |
| 1265 | `var(--vp-palette-ui-foundation-foreground-brand-8)` | không có token foreground nào cùng giá trị |
| 1266 | `var(--vp-palette-ui-foundation-background-muted-3)` | không có token background nào cùng giá trị |
| 1290 | `var(--vp-palette-ui-foundation-ink)` | không có token foreground nào cùng giá trị |
| 1299 | `var(--vp-palette-ui-foundation-panel)` | không có token background nào cùng giá trị |
| 1300 | `var(--vp-palette-ui-foundation-panel-soft)` | không có token background nào cùng giá trị |
| 1313 | `var(--vp-palette-ui-foundation-ty-panel)` | không có token background nào cùng giá trị |

### app/(core)/globals.css (77)
| dòng | giá trị | lý do |
|---|---|---|
| 355 | `#262626` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 355 | `#a1a1a1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 525 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 540 | `var(--vp-palette-grey-1000)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-primary, vp-color-foreground-inverse-strong, vp-color-foreground-black, vp-color-foreground-native |
| 545 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 548 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 551 | `var(--vp-palette-grey-1000)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-primary, vp-color-foreground-inverse-strong, vp-color-foreground-black, vp-color-foreground-native |
| 554 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 571 | `var(--vp-palette-rose-50)` | có token cùng giá trị nhưng khác vai trò (background): vp-color-decor-background-rose-subtle, vp-color-component-sonner-error-surface |
| 572 | `var(--vp-palette-grey-1000)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-primary, vp-color-foreground-inverse-strong, vp-color-foreground-black, vp-color-foreground-native |
| 575 | `var(--vp-palette-overlay-grey-60)` | không có token background nào cùng giá trị |
| 579 | `var(--vp-palette-ui-foundation-btn-secondary-bg)` | không có token background nào cùng giá trị |
| 583 | `var(--vp-palette-grey-1000)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-primary, vp-color-foreground-inverse-strong, vp-color-foreground-black, vp-color-foreground-native |
| 585 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 587 | `var(--vp-palette-grey-1000)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-primary, vp-color-foreground-inverse-strong, vp-color-foreground-black, vp-color-foreground-native |
| 600 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 608 | `var(--vp-palette-grey-950)` | có token cùng giá trị nhưng khác vai trò (border): vp-color-background-inverse-strong-pressed, vp-color-border-inverse-strong, vp-color-component-surface-action-pressed |
| 613 | `var(--vp-palette-ui-foundation-overlay-evaluated)` | không có token background nào cùng giá trị |
| 643 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò background cùng giá trị: vp-color-background-surface-primary, vp-color-background-surface-primary-elevated, vp-color-background-contextual-white, vp-color-background-contextual-overlay-evaluated |
| 644 | `var(--vp-palette-grey-1000)` | nhiều token cùng vai trò background cùng giá trị: vp-color-background-contextual-inverse, vp-color-background-contextual-black, vp-color-background-contextual-overlay-strong |
| 645 | `var(--vp-palette-ui-foundation-btn-secondary-bg)` | không có token background nào cùng giá trị |
| 678 | `var(--vp-palette-ui-foundation-overlay-strong)` | không có token background nào cùng giá trị |
| 680 | `var(--vp-palette-ui-foundation-border-glass)` | không có token border nào cùng giá trị |
| 691 | `#D9B06F` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 726 | `var(--vp-palette-grey-1000)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-primary, vp-color-foreground-inverse-strong, vp-color-foreground-black, vp-color-foreground-native |
| 739 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 744 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 747 | `var(--vp-palette-grey-1000)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-primary, vp-color-foreground-inverse-strong, vp-color-foreground-black, vp-color-foreground-native |
| 750 | `var(--vp-palette-grey-1000)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-primary, vp-color-foreground-inverse-strong, vp-color-foreground-black, vp-color-foreground-native |
| 753 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 762 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò border cùng giá trị: vp-color-border-on-surface, vp-color-border-glass, vp-color-border-absolute-white |
| 770 | `var(--vp-palette-ui-foundation-card-accent)` | không có token background nào cùng giá trị |
| 771 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 774 | `var(--vp-palette-ui-foundation-overlay)` | không có token background nào cùng giá trị |
| 778 | `var(--vp-palette-ui-foundation-btn-secondary-bg-2)` | không có token background nào cùng giá trị |
| 782 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 784 | `var(--vp-palette-grey-1000)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-primary, vp-color-foreground-inverse-strong, vp-color-foreground-black, vp-color-foreground-native |
| 786 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 787 | `var(--vp-palette-grey-800)` | có token cùng giá trị nhưng khác vai trò (border): vp-color-foreground-secondary, vp-color-background-contextual-overlay, vp-color-component-background-toast |
| 788 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò border cùng giá trị: vp-color-border-on-surface, vp-color-border-glass, vp-color-border-absolute-white |
| 799 | `var(--vp-palette-grey-1000)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-primary, vp-color-foreground-inverse-strong, vp-color-foreground-black, vp-color-foreground-native |
| 807 | `var(--vp-palette-grey-950)` | có token cùng giá trị nhưng khác vai trò (border): vp-color-background-inverse-strong-pressed, vp-color-border-inverse-strong, vp-color-component-surface-action-pressed |
| 812 | `var(--vp-palette-ui-foundation-overlay-evaluated-2)` | không có token background nào cùng giá trị |
| 822 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò background cùng giá trị: vp-color-background-surface-primary, vp-color-background-surface-primary-elevated, vp-color-background-contextual-white, vp-color-background-contextual-overlay-evaluated |
| 823 | `var(--vp-palette-grey-1000)` | nhiều token cùng vai trò background cùng giá trị: vp-color-background-contextual-inverse, vp-color-background-contextual-black, vp-color-background-contextual-overlay-strong |
| 824 | `var(--vp-palette-ui-foundation-btn-secondary-bg-2)` | không có token background nào cùng giá trị |
| 857 | `var(--vp-palette-ui-foundation-overlay-strong-2)` | không có token background nào cùng giá trị |
| 859 | `var(--vp-palette-ui-foundation-border-glass)` | không có token border nào cùng giá trị |
| 883 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 890 | `var(--vp-palette-gsm-grey-100)` | không có token foreground nào cùng giá trị |
| 894 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 896 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 898 | `var(--vp-palette-gsm-grey-100)` | không có token foreground nào cùng giá trị |
| 900 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 907 | `var(--vp-palette-gsm-cyan-500)` | có token cùng giá trị nhưng khác vai trò (border): vp-color-component-vinclub-partner-accent-greensm |
| 913 | `var(--vp-palette-gsm-cyan-25)` | không có token background nào cùng giá trị |
| 914 | `var(--vp-palette-gsm-grey-100)` | không có token foreground nào cùng giá trị |
| 916 | `var(--vp-palette-overlay-grey-60)` | không có token background nào cùng giá trị |
| 920 | `var(--vp-palette-ui-foundation-btn-secondary-bg)` | không có token background nào cùng giá trị |
| 923 | `var(--vp-palette-gsm-grey-100)` | không có token foreground nào cùng giá trị |
| 925 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 927 | `var(--vp-palette-gsm-grey-100)` | không có token foreground nào cùng giá trị |
| 928 | `var(--vp-palette-gsm-grey-75)` | không có token border nào cùng giá trị |
| 929 | `var(--vp-palette-gsm-cyan-500)` | có token cùng giá trị nhưng khác vai trò (border): vp-color-component-vinclub-partner-accent-greensm |
| 939 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white |
| 947 | `var(--vp-palette-gsm-cyan-500)` | có token cùng giá trị nhưng khác vai trò (border): vp-color-component-vinclub-partner-accent-greensm |
| 952 | `var(--vp-palette-ui-foundation-overlay-evaluated)` | không có token background nào cùng giá trị |
| 964 | `var(--vp-palette-ui-foundation-btn-border-color)` | không có token border nào cùng giá trị |
| 980 | `var(--vp-palette-grey-0)` | nhiều token cùng vai trò background cùng giá trị: vp-color-background-surface-primary, vp-color-background-surface-primary-elevated, vp-color-background-contextual-white, vp-color-background-contextual-overlay-evaluated |
| 981 | `var(--vp-palette-grey-1000)` | nhiều token cùng vai trò background cùng giá trị: vp-color-background-contextual-inverse, vp-color-background-contextual-black, vp-color-background-contextual-overlay-strong |
| 982 | `var(--vp-palette-ui-foundation-btn-secondary-bg)` | không có token background nào cùng giá trị |
| 1015 | `var(--vp-palette-ui-foundation-overlay-strong)` | không có token background nào cùng giá trị |
| 1017 | `var(--vp-palette-ui-foundation-border-glass)` | không có token border nào cùng giá trị |
| 1068 | `var(--vp-palette-earn-dashboard-btn-bg)` | có token cùng giá trị nhưng khác vai trò (background): vp-color-component-earn-dashboard-btn-bg |
| 1069 | `var(--vp-palette-ui-foundation-pin-border)` | có token cùng giá trị nhưng khác vai trò (border): vp-color-component-reference-cashapp-back-shadow |
| 1216 | `var(--vp-palette-gsm-grey-0)` | có token cùng giá trị nhưng khác vai trò (background): vp-color-component-earn-dashboard-nav-fade, vp-color-button-outlined-disabled-background |
| 1233 | `var(--vp-palette-ui-foundation-earn-chart-bg)` | không có token background nào cùng giá trị |

### app/(vinclub)/vinclub-home/vinpay-header-backdrop.tsx (63)
| dòng | giá trị | lý do |
|---|---|---|
| 9 | `#6e5a54` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 9 | `#dcc6bc` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 9 | `#f8ede7` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 9 | `#585c62` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 9 | `#c3c7cc` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 9 | `#f1f2f4` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 9 | `#6f5221` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 9 | `#c9a560` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 9 | `#f5e7c4` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 10 | `#46546c` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 10 | `#c3ccd9` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 10 | `#eef2f8` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 10 | `#141416` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 10 | `#4a4b50` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 10 | `#c9ccd3` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 10 | `#55402c` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 10 | `#ad9170` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 10 | `#eadcc6` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 14 | `#f6c7b4` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 14 | `#f3d6c4` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 14 | `#fbe7da` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 14 | `#d9dde2` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 14 | `#c9d3dd` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 14 | `#eef1f4` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 14 | `#ffcf6e` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 14 | `#f6a97a` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 14 | `#fff0bf` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 15 | `#b6c6ff` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 15 | `#dcc8ff` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 15 | `#bdeeff` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 15 | `#3d5cff` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 15 | `#9a3cff` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 15 | `#1fb4c8` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 15 | `#e9b38a` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 15 | `#cfa3d9` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 15 | `#f3d8a6` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 21 | `#ffffff` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 23 | `#000000` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 34 | `#0b0b0b` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 72 | `#040916` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 72 | `#0a1d36` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 72 | `#081020` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 72 | `#234a7d` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 73 | `#100b04` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 73 | `#5c3f17` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 73 | `#241707` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 73 | `#d9b06f` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 74 | `#390c19` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 74 | `#9e0025` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 74 | `#5c1429` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 74 | `#b32c4d` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 75 | `#11121c` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 75 | `#6d4ab0` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 75 | `#2e70ad` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 75 | `#388b8b` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 75 | `#a99c51` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 75 | `#b87553` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 75 | `#a54c81` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 76 | `#171006` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 76 | `#62451d` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 76 | `#2b1d0c` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 76 | `#d9b06f` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 80 | `#caa973` | TS/TSX (dữ liệu/canvas) — không tự nối |

### app/(vinpay)/ui-templates/sumeria/vsp/scheme-bg.ts (62)
| dòng | giá trị | lý do |
|---|---|---|
| 17 | `#f1e5cf` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 17 | `#fffaf0` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 17 | `#d8bd8e` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 17 | `#b08d52` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 18 | `#e5e2dd` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 18 | `#f9f8f6` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 18 | `#c6c1b9` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 18 | `#7f7a72` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 20 | `#f1e5cf` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 20 | `#fffaf0` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 20 | `#d8bd8e` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 20 | `#b08d52` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 21 | `#060606` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 21 | `#24211c` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 21 | `#000000` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 21 | `#b08d52` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 22 | `#000000` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 22 | `#2a2621` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 22 | `#000000` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 22 | `#c2a06a` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 60 | `#ffffff` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 63 | `rgba(255,255,255,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 63 | `rgba(214,190,150,.20)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 63 | `rgba(255,255,255,.8)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 63 | `rgba(255,255,255,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 64 | `rgba(255,255,255,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 64 | `rgba(240,224,196,.32)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 64 | `rgba(255,255,255,.95)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 64 | `rgba(255,255,255,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 65 | `rgba(255,255,255,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 65 | `rgba(255,246,230,.55)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 65 | `rgba(255,255,255,1)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 65 | `rgba(255,255,255,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 69 | `#1a1713` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 69 | `#e8d3ac` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 69 | `#0c0b09` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 69 | `#f2e6d0` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 70 | `rgba(255,230,190,.10)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 70 | `rgba(255,252,244,.85)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 70 | `rgba(255,255,255,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 71 | `rgba(0,0,0,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 71 | `rgba(0,0,0,.5)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 71 | `rgba(120,90,50,.10)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 76 | `#000000` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 76 | `rgba(70,66,60,.55)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 76 | `rgba(150,140,125,.42)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 76 | `rgba(255,255,255,.95)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 76 | `rgba(40,38,34,.5)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 76 | `#000000` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 80 | `rgba(0,0,0,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 80 | `rgba(0,0,0,.75)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 81 | `#fdf3f6` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 81 | `#f3f6fd` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 81 | `#f6fbf3` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 81 | `#fdf8ef` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 82 | `#ffffff` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 83 | `#ffffff` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 84 | `#ffffff` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 85 | `#ffffff` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 105 | `rgba(0,0,0,0)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 105 | `rgba(0,0,0,.6)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 105 | `rgba(0,0,0,.18)` | TS/TSX (dữ liệu/canvas) — không tự nối |

### app/(vinpay)/ui-templates/sumeria/vsp/leather-wallet.tsx (26)
| dòng | giá trị | lý do |
|---|---|---|
| 102 | `var(--vp-palette-wallet-card-material-lw-card-balance)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 102 | `var(--vp-palette-wallet-card-material-lw-card-balance-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 102 | `var(--vp-palette-wallet-card-material-lw-card-balance)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 102 | `var(--vp-palette-wallet-card-material-lw-card-balance-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 102 | `var(--vp-palette-wallet-card-material-lw-card-balance-4)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 102 | `var(--vp-palette-wallet-card-material-lw-card-balance-5)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 102 | `var(--vp-palette-wallet-card-material-lw-card-balance-6)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 102 | `var(--vp-palette-wallet-card-material-lw-card-balance-7)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 104 | `var(--vp-palette-dark-matter-transparent)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 104 | `var(--vp-palette-ui-foundation-glass)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 104 | `var(--vp-palette-dark-matter-transparent)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 104 | `var(--vp-palette-wallet-card-material-lw-card-balance-8)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 104 | `var(--vp-palette-wallet-card-material-lw-card-balance-9)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 104 | `var(--vp-palette-wallet-card-material-lw-card-balance-10)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 104 | `var(--vp-palette-wallet-card-material-lw-card-balance-11)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 104 | `var(--vp-palette-wallet-card-material-lw-card-balance-12)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 105 | `var(--vp-palette-dark-matter-transparent)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 105 | `var(--vp-palette-vinclub-ref-layouts-line-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 105 | `var(--vp-palette-dark-matter-transparent)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 213 | `var(--vp-palette-ui-foundation-overlay-evaluated)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 230 | `var(--vp-palette-wallet-card-material-overlay)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 230 | `var(--vp-palette-cta-material-cta-shadow-layer-2-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 230 | `var(--vp-palette-wallet-card-material-overlay-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 230 | `var(--vp-palette-ui-foundation-outline-strong)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 232 | `var(--vp-palette-wallet-card-material-veil)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 232 | `var(--vp-palette-vinclub-v2-ob-line)` | TS/TSX (dữ liệu/canvas) — không tự nối |

### app/(vinpay)/ui-templates/sumeria/vsp/client.tsx (22)
| dòng | giá trị | lý do |
|---|---|---|
| 240 | `var(--vp-palette-vinclub-layout-preview-sidebar)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 240 | `var(--vp-palette-wallet-pearl-backdrop-top)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 240 | `var(--vp-palette-wallet-pearl-backdrop-middle)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 240 | `var(--vp-palette-wallet-pearl-backdrop-bottom)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 240 | `var(--vp-palette-wallet-champagne-backdrop-glint)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 240 | `var(--vp-palette-wallet-champagne-backdrop-body)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 240 | `var(--vp-palette-wallet-champagne-backdrop-edge)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 240 | `var(--vp-palette-vas-mist-highlight)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 240 | `var(--vp-palette-vas-mist-body)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 240 | `var(--vp-palette-vas-mist-shade)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 240 | `var(--vp-palette-wallet-blush-backdrop-glint)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 240 | `var(--vp-palette-wallet-blush-backdrop-body)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 240 | `var(--vp-palette-wallet-blush-backdrop-edge)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 387 | `#111d35` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 729 | `#111d35` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 733 | `#2a1e12` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 733 | `#6b4a22` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 733 | `#111d35` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 733 | `#8a5a3c` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 1144 | `var(--vp-palette-wallet-earn-emerald-background)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 1144 | `var(--vp-palette-wallet-earn-emerald-background-stop-2)` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 1144 | `var(--vp-palette-wallet-earn-emerald-background-stop-3)` | TS/TSX (dữ liệu/canvas) — không tự nối |

### app/cta-material.css (13)
| dòng | giá trị | lý do |
|---|---|---|
| 82 | `#cabea8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 82 | `#0e0d0b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 82 | `#0e0d0b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 83 | `#cabea8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 83 | `#4d422e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 83 | `#4d422e` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 84 | `#292b2b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 84 | `#292b2b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 85 | `#0e0d0b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 85 | `#cabea8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 85 | `#cabea8` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 86 | `#d8c299` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 86 | `#d8c299` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |

### app/(vinclub)/globals.css (9)
| dòng | giá trị | lý do |
|---|---|---|
| 319 | `#262626` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 319 | `#a1a1a1` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 494 | `#00000008` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 495 | `var(--vp-palette-ui-foundation-pin-border)` | có token cùng giá trị nhưng khác vai trò (border): vp-color-component-reference-cashapp-back-shadow |
| 496 | `var(--vp-palette-ui-foundation-outline-base)` | không có token border nào cùng giá trị |
| 497 | `var(--vp-palette-ui-foundation-outline-strong)` | có token cùng giá trị nhưng khác vai trò (border): vp-color-component-driver-back-swipe-shadow |
| 609 | `var(--vp-palette-ui-foundation-outline-subtle)` | không có token border nào cùng giá trị |
| 610 | `var(--vp-palette-ui-foundation-btn-secondary-bg-2)` | không có token border nào cùng giá trị |
| 611 | `var(--vp-palette-ui-foundation-glass)` | không có token border nào cùng giá trị |

### app/(vinpay)/vinclub/theme.css (6)
| dòng | giá trị | lý do |
|---|---|---|
| 13 | `var(--vp-palette-vinclub-layout-preview-selected-surface)` | có token cùng giá trị nhưng khác vai trò (foreground): vp-color-component-vinclub-layout-preview-selected-surface |
| 23 | `var(--vp-palette-vinclub-theme-brand-secondary)` | không có token border nào cùng giá trị |
| 25 | `var(--vp-palette-vinclub-layout-preview-selected-surface)` | có token cùng giá trị nhưng khác vai trò (border): vp-color-component-vinclub-layout-preview-selected-surface |
| 60 | `var(--vp-palette-vinclub-layout-preview-ink)` | có token cùng giá trị nhưng khác vai trò (foreground): vp-color-component-vinclub-layout-preview-ink, vp-color-component-vinclub-ui-promo-tag-surface-stone, vp-color-component-vinclub-ui-fan-shadow-stone |
| 61 | `var(--vp-palette-vinclub-theme-gold-light)` | không có token foreground nào cùng giá trị |
| 65 | `var(--vp-palette-vinclub-theme-gold-light)` | không có token border nào cùng giá trị |

### packages/design-system/components/ui/surfaces.css (6)
| dòng | giá trị | lý do |
|---|---|---|
| 1145 | `#0000` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1159 | `#0000` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1177 | `#0000` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1186 | `#0000` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1200 | `#fff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1205 | `#0000` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |

### packages/design-system/components/ui/rest-classes.ts (5)
| dòng | giá trị | lý do |
|---|---|---|
| 201 | `#ccc` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 205 | `#fff` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 208 | `#ccc` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 214 | `#ccc` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 217 | `#fff` | TS/TSX (dữ liệu/canvas) — không tự nối |

### packages/design-system/src/react-dom/styles/utilities/revolut.css (4)
| dòng | giá trị | lý do |
|---|---|---|
| 55 | `#585871` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 55 | `#010030` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 90 | `#E8C88A` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 90 | `#D9B06F` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |

### packages/design-system/src/react-dom/prism-sphere-generating/prism-theme.ts (4)
| dòng | giá trị | lý do |
|---|---|---|
| 9 | `#EDE4FF` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 9 | `#C4B0FF` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 9 | `#9F7BFF` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 9 | `#F0ABFC` | TS/TSX (dữ liệu/canvas) — không tự nối |

### packages/design-system/src/react-dom/search-prism-renderer.ts (4)
| dòng | giá trị | lý do |
|---|---|---|
| 19 | `#FFF4DE` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 19 | `#F5E6C3` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 19 | `#D9B06F` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 19 | `#EAD3A5` | TS/TSX (dữ liệu/canvas) — không tự nối |

### packages/design-system/src/react-dom/styles/utilities/vpoint.css (3)
| dòng | giá trị | lý do |
|---|---|---|
| 1 | `#fff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 1 | `#1b1b1b` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 80 | `#0d3f9c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |

### apps/vinclub/dls/react/styles/utilities/vsp.css (3)
| dòng | giá trị | lý do |
|---|---|---|
| 25 | `#433836` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 25 | `#3d2f2c` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
| 179 | `#111d35` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |

### app/(vinclub)/vinclub-home/visual-10/home-search.tsx (3)
| dòng | giá trị | lý do |
|---|---|---|
| 6 | `#F5E6C3` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 6 | `#D9B06F` | TS/TSX (dữ liệu/canvas) — không tự nối |
| 6 | `#F2A96A` | TS/TSX (dữ liệu/canvas) — không tự nối |

### app/(vinclub)/vsp-tokens.css (3)
| dòng | giá trị | lý do |
|---|---|---|
| 33 | `#ffffff59` | không có token border nào cùng giá trị |
| 45 | `#ffffff59` | không có token border nào cùng giá trị |
| 57 | `#ffffff59` | không có token border nào cùng giá trị |

### app/(core)/brand-themes.css (1)
| dòng | giá trị | lý do |
|---|---|---|
| 281 | `#762338` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |

### app/(core)/(vsp)/core-wallet/flows/_model.ts (1)
| dòng | giá trị | lý do |
|---|---|---|
| 129 | `#418` | TS/TSX (dữ liệu/canvas) — không tự nối |

### packages/design-system/components/ui/products.css (1)
| dòng | giá trị | lý do |
|---|---|---|
| 742 | `#fff` | không rõ vai trò (gradient, shadow, biến không tên vai trò…) |
