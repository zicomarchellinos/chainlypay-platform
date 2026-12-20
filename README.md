# ChainlyPay

Dompet digital ekosistem Chainly — folder terpisah `chainlypay/`, repo `chainlypay-platform`.

**Demo live:** https://zmsg.my.id/chainlypay/

## Fitur
- Saldo ChainlyPay, ID akun nomor HP
- **Isi saldo dari ChainlyBank** — deep link ke bank, tujuan ChainlyPay terdeteksi otomatis namanya, review + PIN, gratis sesama Chainly, mutasi dua sisi, realtime (storage + MQTT lintas perangkat)
- **Transfer kembali ke ChainlyBank** — nomor rekening terdeteksi otomatis namanya
- Transfer sesama ChainlyPay deteksi nama otomatis, QRIS, pulsa & data, tagihan
- Bayar **ChainlyMarketplace** pakai saldo (dari checkout marketplace)
- Dashboard grafik garis saldo 7 hari, riwayat, promo, PIN
- **Satu akun ChainlySSO** dengan ChainlyBank & ChainlyMarketplace
- ID/EN, responsif HP/desktop, aksen violet-biru

## Arsitektur trio Chainly
Bank (`chainlybank/`) → top-up → Pay (`chainlypay/`) → bayar → Marketplace (`chainlymarketplace/`);
Marketplace juga bisa dibayar VA ChainlyBank langsung.

## Jalankan lokal
```bash
npm test
npm start  # http://localhost:4182
```

Demo: saldo contoh di localStorage browser, bukan uang nyata. PIN demo 123456.
