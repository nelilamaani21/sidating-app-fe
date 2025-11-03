# sidating-app-fe

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

## Hasil Test

![Hasil coverage](./tests_coverage.png)

## Pertanyaan 1: Perhatikan apa yang terjadi pada file index.vue pada branch feat/tutorial-6. Apa yang terjadi setelah git cherry-pick dilakukan? Apakah kita bisa melakukan cherry-pick tanpa harus melakukan commit?

Setelah menjalankan perintah git cherry-pick, Git akan menyalin commit tertentu dari branch lain (dalam hal ini tutorial6-for-cherrypick) ke branch aktif (feat/tutorial-6). Perubahan yang ada pada commit yang dipilih akan diterapkan secara otomatis ke file tutorial-6/index.vue, sehingga isi file di branch feat/tutorial-6 akan sama seperti perubahan di commit yang diambil.

Secara default, git cherry-pick akan langsung membuat commit baru di branch aktif dengan isi yang sama seperti commit asalnya. Jadi, setiap kali kita melakukan git cherry-pick, Git otomatis menambahkan commit baru tanpa perlu melakukan git add dan git commit lagi.

Jika ingin hanya mengambil perubahan tanpa langsung membuat commit, kita bisa menggunakan opsi: git cherry-pick --no-commit <commit-id>

Source: https://learn.microsoft.com/en-us/azure/devops/repos/git/cherry-pick?view=azure-devops&tabs=browser
https://medium.com/@eduardosilva_94960/git-tips-understanding-the-power-of-cherry-pick-with-no-commit-5c74a53dda1d

## Pertanyaan 2: Apa yang menjadi penyebab dari konflik tersebut?

konflik terjadi karena kedua branch melakukan perubahan di baris yang sama, namun dengan isi yang berbeda. Git tidak dapat secara otomatis menentukan versi mana yang harus dipertahankan, sehingga menandai file tersebut sebagai conflict, dan pengguna diminta menyelesaikannya dengan manual.
source: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/resolving-a-merge-conflict-using-the-command-line

## Pertanyaan 3: Perbedaan antara rebase --continue, rebase --skip, dan rebase --abort:

git rebase --continue digunakan untuk melanjutkan proses rebase setelah konflik berhasil diselesaikan.

git rebase --skip digunakan untuk melewati commit yang bermasalah dan commit tersebut tidak akan diterapkan.

git rebase --abort digunakan untuk membatalkan seluruh proses rebase dan mengembalikan branch kedalam kondisi sebelum rebase dimulai.

source:
https://docs-github-com.translate.goog/en/get-started/using-git/resolving-merge-conflicts-after-a-git-rebase?_x_tr_sl=en&_x_tr_tl=id&_x_tr_hl=id&_x_tr_pto=sge&_x_tr_hist=true

## Pertanyaan 4: Apa perbedaan Git Merge dan Git Rebase?

Git Merge menggabungkan dua branch dengan membuat commit baru, sedangkan Git Rebase menempelkan commit ke atas branch lain sehingga riwayat menjadi linear tanpa merge commit tambahan.

0efdd53 (HEAD -> tutorial6-rebase-2) tutorial6: add two.vue file
16e4163 tutorial6: solve rebase.vue conflict
a6d28b4 (tutorial6-rebase-1) tutorial6: add one.vue file
b79aeb0 tutorial6: add rebase file on rebase-1
4c887ea (feat/tutorial-6) Merge branch 'tutorial6-for-merge' into feat/tutorial-6

Berdasarkan hasil git log --oneline, setelah dilakukan rebase, commit dari branch tutorial6-rebase-2 (commit 0efdd53 dan 16e4163) berada di atas commit dari branch tutorial6-rebase-1 (commit a6d28b4 dan b79aeb0).

Riwayat commit menjadi linear tanpa adanya merge commit baru, menunjukkan bahwa proses rebase berhasil dan menghasilkan riwayat yang lebih bersih dibandingkan merge.

source: https://zapier.com/blog/git-rebase-vs-merge/

## Pertanyaan 5: Mengapa hal pada langkah 4 bisa terjadi? Mengapa Git Stash menjadi solusinya?Bagaimana jika tidak melakukan Git Stash Pop?

Hal ini terjadi karena perubahan (uncommitted changes) pada file stash.vue di branch tutorial6-stash-1.
Git mencegah perpindahan branch agar perubahan tersebut tidak hilang atau tertimpa oleh isi branch lain.

git stash digunakan untuk menyimpan perubahan sementara yang belum di-commit, sehingga dapat berpindah branch tanpa kehilangan modifikasi tersebut.

jika tidak melakukan git stash pop, perubahan akan tetap tersimpan di “daftar stash” Git dan tidak muncul di working directory.

source: https://www.konsepkoding.com/2024/08/12-memahami-git-stash-menyimpan-perubahan-sementara.html

## pertanyaan 6: Sebutkan dan jelaskan tiga tipe dari Git Reset

a. --soft untuk mengembalikan posisi HEAD ke commit tertentu tanpa menghapus perubahan yang ada di staging area.
b. --mixed untuk mengembalikan HEAD dan menghapus staging area, tetapi tetap menyimpan perubahan di working directory. File masih ada di folder kerja, hanya belum di-add ulang.
c. --hard untuk mengembalikan HEAD, staging area, dan working directory ke commit tertentu.
Semua perubahan yang belum di-commit akan hilang.
Biasanya digunakan jika ingin benar-benar menghapus perubahan terakhir dan kembali ke kondisi stabil.

Source: https://www-atlassian-com.translate.goog/git/tutorials/undoing-changes/git-reset?_x_tr_sl=en&_x_tr_tl=id&_x_tr_hl=id&_x_tr_pto=sge#:~:text=Perintah%20git%20reset%20adalah%20alat,%2C%20%2D%2Dmixed%20%2C%20%2D%2Dhard%20.

## pertanyaan 7: Apa itu git revert? perbedaanya dengan git reset?

git revert yaitu fungsi untuk membatalkan commit dengan membuat commit baru yang membalik perubahan. Sedangkan git reset berfungsi untuk memindahkan pointer cabang (HEAD) ke komit lama dengan membuang commit setelahnya dari riwayat cabang tersebut.

Source: https://www.codepolitan.com/blog/mengenal-perbedaan-git-revert-git-reset-dan-git-checkout/

## pertanyaan 8: ![alt text](no8.drawio.png)

## pertanyaan 9:

![alt text](nomor9.drawio.png)
![Hasil coverage](./tests_coverage.png)
