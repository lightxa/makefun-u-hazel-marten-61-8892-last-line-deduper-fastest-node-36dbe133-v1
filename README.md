# Last-Line Deduper: fastest Node 22 dedup

[![make.fun · u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/lightxa/makefun-u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133-v1/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/lightxa/makefun-u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133-v1/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)

Program Node 22 yang menghapus baris duplikat dari satu file teks UTF-8,
mempertahankan kemunculan terakhir setiap baris, dengan urutan output
mengikuti urutan kemunculan terakhir tersebut.

## Pendekatan

Seluruh file dibaca sekali lalu dipecah hanya pada LF, jadi CR, spasi,
dan perbedaan kapital tetap menjadi bagian pembeda baris, dan BOM di
awal file tetap terbawa pada baris pertamanya. Sentinel kosong sesudah
newline penutup dibuang, sehingga file berisi satu newline terbaca
sebagai satu baris kosong.

Array baris kemudian dipindai dari belakang dengan sebuah `Set`. Saat
memindai dari belakang, pertemuan pertama dengan suatu baris adalah
kemunculan terakhirnya dari depan, jadi baris yang belum ada di `Set`
dikumpulkan dan sisanya dilewati. Hasil kumpul dibalik sekali, digabung
dengan LF, dan ditutup satu newline. Seluruh proses linear terhadap
jumlah baris, tanpa penghapusan berulang di tengah array, dan memakai
primitif bawaan V8 yang cepat untuk pemecahan string, hashing `Set`,
dan penggabungan akhir.

Tanpa argumen, program membaca satu satunya file `<id>.in` di `/input`
dan menulis `/output/<id>.out`, lalu keluar dengan kode 0.

## Cara uji

Uji lokal memakai dua argumen opsional, file masuk dan file keluar:

```sh
printf 'cherry\nbanana\ncherry\ndate\napple\nbanana\n' > /tmp/in.txt
node main.ts /tmp/in.txt /tmp/out.txt
cat /tmp/out.txt
```

Output yang diharapkan:

```text
cherry
date
apple
banana
```

Kasus lain yang layak diuji dengan cara yang sama: file satu baris,
baris kosong yang berulang, baris Unicode, BOM di awal file, dan baris
yang hanya berbeda spasi atau kapital yang harus tetap dianggap beda.
