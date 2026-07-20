# turkiye-81-il-gezi-rehberi.md -> js/turkiye-81-data.js
$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot -Parent

$mdPath = Join-Path $root "turkiye-81-il-gezi-rehberi.md"
$outPath = Join-Path $root "js\turkiye-81-data.js"
$geoUrl = "https://raw.githubusercontent.com/cihadturhan/tr-geojson/master/geo/tr-cities-utf8.json"

# GitHub's raw endpoint requires a modern TLS version on some Windows PowerShell
# installations. The data remains usable without polygons when offline; the app
# falls back to city markers in that case.
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

# Il metadata: id, tr name, en name, lat, lng, region tr/en
$provinces = @{
    "Adana" = @{ id="adana"; en="Adana"; lat=37.0000; lng=35.3213; regionTr="Akdeniz · Türkiye"; regionEn="Mediterranean · Turkey" }
    "Adıyaman" = @{ id="adiyaman"; en="Adiyaman"; lat=37.7648; lng=38.2786; regionTr="Güneydoğu Anadolu · Türkiye"; regionEn="Southeastern Anatolia · Turkey" }
    "Afyonkarahisar" = @{ id="afyonkarahisar"; en="Afyonkarahisar"; lat=38.7507; lng=30.5567; regionTr="Ege · Türkiye"; regionEn="Aegean · Turkey" }
    "Ağrı" = @{ id="agri"; en="Agri"; lat=39.7191; lng=43.0503; regionTr="Doğu Anadolu · Türkiye"; regionEn="Eastern Anatolia · Turkey" }
    "Amasya" = @{ id="amasya"; en="Amasya"; lat=40.6499; lng=35.8353; regionTr="Karadeniz · Türkiye"; regionEn="Black Sea · Turkey" }
    "Ankara" = @{ id="ankara"; en="Ankara"; lat=39.9334; lng=32.8597; regionTr="İç Anadolu · Türkiye"; regionEn="Central Anatolia · Turkey" }
    "Antalya" = @{ id="antalya"; en="Antalya"; lat=36.8969; lng=30.7133; regionTr="Akdeniz · Türkiye"; regionEn="Mediterranean · Turkey" }
    "Artvin" = @{ id="artvin"; en="Artvin"; lat=41.1828; lng=41.8183; regionTr="Karadeniz · Türkiye"; regionEn="Black Sea · Turkey" }
    "Aydın" = @{ id="aydin"; en="Aydin"; lat=37.8560; lng=27.8416; regionTr="Ege · Türkiye"; regionEn="Aegean · Turkey" }
    "Balıkesir" = @{ id="balikesir"; en="Balikesir"; lat=39.6484; lng=27.8826; regionTr="Marmara · Türkiye"; regionEn="Marmara · Turkey" }
    "Bilecik" = @{ id="bilecik"; en="Bilecik"; lat=40.0567; lng=30.0665; regionTr="Marmara · Türkiye"; regionEn="Marmara · Turkey" }
    "Bingöl" = @{ id="bingol"; en="Bingol"; lat=38.8853; lng=40.4983; regionTr="Doğu Anadolu · Türkiye"; regionEn="Eastern Anatolia · Turkey" }
    "Bitlis" = @{ id="bitlis"; en="Bitlis"; lat=38.4006; lng=42.1095; regionTr="Doğu Anadolu · Türkiye"; regionEn="Eastern Anatolia · Turkey" }
    "Bolu" = @{ id="bolu"; en="Bolu"; lat=40.7392; lng=31.6089; regionTr="Karadeniz · Türkiye"; regionEn="Black Sea · Turkey" }
    "Burdur" = @{ id="burdur"; en="Burdur"; lat=37.7203; lng=30.2908; regionTr="Akdeniz · Türkiye"; regionEn="Mediterranean · Turkey" }
    "Bursa" = @{ id="bursa"; en="Bursa"; lat=40.1826; lng=29.0665; regionTr="Marmara · Türkiye"; regionEn="Marmara · Turkey" }
    "Çanakkale" = @{ id="canakkale"; en="Canakkale"; lat=40.1553; lng=26.4142; regionTr="Marmara · Türkiye"; regionEn="Marmara · Turkey" }
    "Çankırı" = @{ id="cankiri"; en="Cankiri"; lat=40.6013; lng=33.6134; regionTr="İç Anadolu · Türkiye"; regionEn="Central Anatolia · Turkey" }
    "Çorum" = @{ id="corum"; en="Corum"; lat=40.5506; lng=34.9556; regionTr="Karadeniz · Türkiye"; regionEn="Black Sea · Turkey" }
    "Denizli" = @{ id="denizli"; en="Denizli"; lat=37.7765; lng=29.0864; regionTr="Ege · Türkiye"; regionEn="Aegean · Turkey" }
    "Diyarbakır" = @{ id="diyarbakir"; en="Diyarbakir"; lat=37.9144; lng=40.2306; regionTr="Güneydoğu Anadolu · Türkiye"; regionEn="Southeastern Anatolia · Turkey" }
    "Edirne" = @{ id="edirne"; en="Edirne"; lat=41.6771; lng=26.5557; regionTr="Marmara · Türkiye"; regionEn="Marmara · Turkey" }
    "Elazığ" = @{ id="elazig"; en="Elazig"; lat=38.6810; lng=39.2264; regionTr="Doğu Anadolu · Türkiye"; regionEn="Eastern Anatolia · Turkey" }
    "Erzincan" = @{ id="erzincan"; en="Erzincan"; lat=39.7500; lng=39.5000; regionTr="Doğu Anadolu · Türkiye"; regionEn="Eastern Anatolia · Turkey" }
    "Erzurum" = @{ id="erzurum"; en="Erzurum"; lat=39.9043; lng=41.2679; regionTr="Doğu Anadolu · Türkiye"; regionEn="Eastern Anatolia · Turkey" }
    "Eskişehir" = @{ id="eskisehir"; en="Eskisehir"; lat=39.7767; lng=30.5206; regionTr="İç Anadolu · Türkiye"; regionEn="Central Anatolia · Turkey" }
    "Gaziantep" = @{ id="gaziantep"; en="Gaziantep"; lat=37.0662; lng=37.3833; regionTr="Güneydoğu Anadolu · Türkiye"; regionEn="Southeastern Anatolia · Turkey" }
    "Giresun" = @{ id="giresun"; en="Giresun"; lat=40.9128; lng=38.3895; regionTr="Karadeniz · Türkiye"; regionEn="Black Sea · Turkey" }
    "Gümüşhane" = @{ id="gumushane"; en="Gumushane"; lat=40.4386; lng=39.5086; regionTr="Karadeniz · Türkiye"; regionEn="Black Sea · Turkey" }
    "Hakkâri" = @{ id="hakkari"; en="Hakkari"; lat=37.5744; lng=43.7408; regionTr="Doğu Anadolu · Türkiye"; regionEn="Eastern Anatolia · Turkey" }
    "Hatay" = @{ id="hatay"; en="Hatay"; lat=36.4018; lng=36.3498; regionTr="Akdeniz · Türkiye"; regionEn="Mediterranean · Turkey" }
    "Isparta" = @{ id="isparta"; en="Isparta"; lat=37.7648; lng=30.5566; regionTr="Akdeniz · Türkiye"; regionEn="Mediterranean · Turkey" }
    "Mersin" = @{ id="mersin"; en="Mersin"; lat=36.8121; lng=34.6415; regionTr="Akdeniz · Türkiye"; regionEn="Mediterranean · Turkey" }
    "İstanbul" = @{ id="istanbul"; en="Istanbul"; lat=41.0054; lng=28.9768; regionTr="Marmara · Türkiye"; regionEn="Marmara · Turkey" }
    "İzmir" = @{ id="izmir"; en="Izmir"; lat=38.4192; lng=27.1287; regionTr="Ege · Türkiye"; regionEn="Aegean · Turkey" }
    "Kars" = @{ id="kars"; en="Kars"; lat=40.6013; lng=43.0975; regionTr="Doğu Anadolu · Türkiye"; regionEn="Eastern Anatolia · Turkey" }
    "Kastamonu" = @{ id="kastamonu"; en="Kastamonu"; lat=41.3887; lng=33.7827; regionTr="Karadeniz · Türkiye"; regionEn="Black Sea · Turkey" }
    "Kayseri" = @{ id="kayseri"; en="Kayseri"; lat=38.7312; lng=35.4787; regionTr="İç Anadolu · Türkiye"; regionEn="Central Anatolia · Turkey" }
    "Kırklareli" = @{ id="kirklareli"; en="Kirklareli"; lat=41.7333; lng=27.2167; regionTr="Marmara · Türkiye"; regionEn="Marmara · Turkey" }
    "Konya" = @{ id="konya"; en="Konya"; lat=37.8746; lng=32.4932; regionTr="İç Anadolu · Türkiye"; regionEn="Central Anatolia · Turkey" }
    "Kütahya" = @{ id="kutahya"; en="Kutahya"; lat=39.4167; lng=29.9833; regionTr="Ege · Türkiye"; regionEn="Aegean · Turkey" }
    "Malatya" = @{ id="malatya"; en="Malatya"; lat=38.3552; lng=38.3095; regionTr="Doğu Anadolu · Türkiye"; regionEn="Eastern Anatolia · Turkey" }
    "Manisa" = @{ id="manisa"; en="Manisa"; lat=38.6191; lng=27.4289; regionTr="Ege · Türkiye"; regionEn="Aegean · Turkey" }
    "Kahramanmaraş" = @{ id="kahramanmaras"; en="Kahramanmaras"; lat=37.5858; lng=36.9371; regionTr="Akdeniz · Türkiye"; regionEn="Mediterranean · Turkey" }
    "Mardin" = @{ id="mardin"; en="Mardin"; lat=37.3212; lng=40.7245; regionTr="Güneydoğu Anadolu · Türkiye"; regionEn="Southeastern Anatolia · Turkey" }
    "Muğla" = @{ id="mugla"; en="Mugla"; lat=37.2153; lng=28.3636; regionTr="Ege · Türkiye"; regionEn="Aegean · Turkey" }
    "Muş" = @{ id="mus"; en="Mus"; lat=38.9462; lng=41.7539; regionTr="Doğu Anadolu · Türkiye"; regionEn="Eastern Anatolia · Turkey" }
    "Nevşehir" = @{ id="nevsehir"; en="Nevsehir"; lat=38.6939; lng=34.6857; regionTr="İç Anadolu · Türkiye"; regionEn="Central Anatolia · Turkey" }
    "Niğde" = @{ id="nigde"; en="Nigde"; lat=37.9667; lng=34.6833; regionTr="İç Anadolu · Türkiye"; regionEn="Central Anatolia · Turkey" }
    "Ordu" = @{ id="ordu"; en="Ordu"; lat=40.9839; lng=37.8764; regionTr="Karadeniz · Türkiye"; regionEn="Black Sea · Turkey" }
    "Rize" = @{ id="rize"; en="Rize"; lat=41.0201; lng=40.5234; regionTr="Karadeniz · Türkiye"; regionEn="Black Sea · Turkey" }
    "Sakarya" = @{ id="sakarya"; en="Sakarya"; lat=40.7569; lng=30.3783; regionTr="Marmara · Türkiye"; regionEn="Marmara · Turkey" }
    "Samsun" = @{ id="samsun"; en="Samsun"; lat=41.2867; lng=36.3300; regionTr="Karadeniz · Türkiye"; regionEn="Black Sea · Turkey" }
    "Siirt" = @{ id="siirt"; en="Siirt"; lat=37.9333; lng=41.9500; regionTr="Güneydoğu Anadolu · Türkiye"; regionEn="Southeastern Anatolia · Turkey" }
    "Sinop" = @{ id="sinop"; en="Sinop"; lat=42.0264; lng=35.1551; regionTr="Karadeniz · Türkiye"; regionEn="Black Sea · Turkey" }
    "Sivas" = @{ id="sivas"; en="Sivas"; lat=39.7477; lng=37.0179; regionTr="İç Anadolu · Türkiye"; regionEn="Central Anatolia · Turkey" }
    "Tekirdağ" = @{ id="tekirdag"; en="Tekirdag"; lat=40.9781; lng=27.5117; regionTr="Marmara · Türkiye"; regionEn="Marmara · Turkey" }
    "Tokat" = @{ id="tokat"; en="Tokat"; lat=40.3167; lng=36.5500; regionTr="Karadeniz · Türkiye"; regionEn="Black Sea · Turkey" }
    "Trabzon" = @{ id="trabzon"; en="Trabzon"; lat=41.0027; lng=39.7168; regionTr="Karadeniz · Türkiye"; regionEn="Black Sea · Turkey" }
    "Tunceli" = @{ id="tunceli"; en="Tunceli"; lat=39.1079; lng=39.5401; regionTr="Doğu Anadolu · Türkiye"; regionEn="Eastern Anatolia · Turkey" }
    "Şanlıurfa" = @{ id="sanliurfa"; en="Sanliurfa"; lat=37.1591; lng=38.7969; regionTr="Güneydoğu Anadolu · Türkiye"; regionEn="Southeastern Anatolia · Turkey" }
    "Uşak" = @{ id="usak"; en="Usak"; lat=38.6823; lng=29.4082; regionTr="Ege · Türkiye"; regionEn="Aegean · Turkey" }
    "Van" = @{ id="van"; en="Van"; lat=38.4891; lng=43.4089; regionTr="Doğu Anadolu · Türkiye"; regionEn="Eastern Anatolia · Turkey" }
    "Yozgat" = @{ id="yozgat"; en="Yozgat"; lat=39.8181; lng=34.8147; regionTr="İç Anadolu · Türkiye"; regionEn="Central Anatolia · Turkey" }
    "Zonguldak" = @{ id="zonguldak"; en="Zonguldak"; lat=41.4564; lng=31.7987; regionTr="Karadeniz · Türkiye"; regionEn="Black Sea · Turkey" }
    "Aksaray" = @{ id="aksaray"; en="Aksaray"; lat=38.3687; lng=34.0370; regionTr="İç Anadolu · Türkiye"; regionEn="Central Anatolia · Turkey" }
    "Bayburt" = @{ id="bayburt"; en="Bayburt"; lat=40.2552; lng=40.2249; regionTr="Karadeniz · Türkiye"; regionEn="Black Sea · Turkey" }
    "Karaman" = @{ id="karaman"; en="Karaman"; lat=37.1759; lng=33.2287; regionTr="İç Anadolu · Türkiye"; regionEn="Central Anatolia · Turkey" }
    "Kırıkkale" = @{ id="kirikkale"; en="Kirikkale"; lat=39.8468; lng=33.5153; regionTr="İç Anadolu · Türkiye"; regionEn="Central Anatolia · Turkey" }
    "Batman" = @{ id="batman"; en="Batman"; lat=37.8812; lng=41.1351; regionTr="Güneydoğu Anadolu · Türkiye"; regionEn="Southeastern Anatolia · Turkey" }
    "Şırnak" = @{ id="sirnak"; en="Sirnak"; lat=37.5164; lng=42.4611; regionTr="Güneydoğu Anadolu · Türkiye"; regionEn="Southeastern Anatolia · Turkey" }
    "Bartın" = @{ id="bartin"; en="Bartin"; lat=41.6344; lng=32.3375; regionTr="Karadeniz · Türkiye"; regionEn="Black Sea · Turkey" }
    "Ardahan" = @{ id="ardahan"; en="Ardahan"; lat=41.1105; lng=42.7022; regionTr="Doğu Anadolu · Türkiye"; regionEn="Eastern Anatolia · Turkey" }
    "Iğdır" = @{ id="igdir"; en="Igdir"; lat=39.9167; lng=44.0333; regionTr="Doğu Anadolu · Türkiye"; regionEn="Eastern Anatolia · Turkey" }
    "Yalova" = @{ id="yalova"; en="Yalova"; lat=40.6500; lng=29.2667; regionTr="Marmara · Türkiye"; regionEn="Marmara · Turkey" }
    "Karabük" = @{ id="karabuk"; en="Karabuk"; lat=41.2061; lng=32.6204; regionTr="Karadeniz · Türkiye"; regionEn="Black Sea · Turkey" }
    "Kilis" = @{ id="kilis"; en="Kilis"; lat=36.7184; lng=37.1212; regionTr="Güneydoğu Anadolu · Türkiye"; regionEn="Southeastern Anatolia · Turkey" }
    "Osmaniye" = @{ id="osmaniye"; en="Osmaniye"; lat=37.0742; lng=36.2478; regionTr="Akdeniz · Türkiye"; regionEn="Mediterranean · Turkey" }
    "Düzce" = @{ id="duzce"; en="Duzce"; lat=40.8438; lng=31.1565; regionTr="Karadeniz · Türkiye"; regionEn="Black Sea · Turkey" }
    "Kırşehir" = @{ id="kirsehir"; en="Kirsehir"; lat=39.1425; lng=34.1709; regionTr="İç Anadolu · Türkiye"; regionEn="Central Anatolia · Turkey" }
    "Kocaeli" = @{ id="kocaeli"; en="Kocaeli"; lat=40.8533; lng=29.8815; regionTr="Marmara · Türkiye"; regionEn="Marmara · Turkey" }
}

function Escape-Js([string]$s) {
    if ($null -eq $s) { return "" }
    return ($s -replace '\\','\\' -replace '"','\"' -replace "`r",'' -replace "`n",'\n')
}

function Slugify([string]$s) {
    $s = $s.ToLowerInvariant()
    $map = @{
        'ç'='c'; 'ğ'='g'; 'ı'='i'; 'ö'='o'; 'ş'='s'; 'ü'='u'
        'â'='a'; 'î'='i'; 'û'='u'; ' '='_'; '('=''; ')'=''; '-'='_'
    }
    foreach ($k in $map.Keys) { $s = $s.Replace($k, $map[$k]) }
    $s = ($s -replace '[^a-z0-9_]', '')
    return $s
}

function Infer-Category([string]$name) {
    $n = $name.ToLowerInvariant()
    if ($n -match 'camii|cami|medrese|müzesi|türbe|darüş') { return 'cami' }
    if ($n -match 'kalesi|kale|kule|mozole') { return 'kule' }
    if ($n -match 'termal|traverten|kaplıca|havuz') { return 'termal' }
    if ($n -match 'balon|göreme') { return 'balon' }
    return 'antik'
}

Write-Host "Parsing $mdPath ..."
$md = Get-Content -Path $mdPath -Raw -Encoding UTF8
$sections = [regex]::Split($md, '(?=^### )', [System.Text.RegularExpressions.RegexOptions]::Multiline) | Where-Object { $_ -match '^### ' }

Write-Host "Fetching boundaries ..."
$geo = $null
try {
    $geo = Invoke-RestMethod -Uri $geoUrl
} catch {
    Write-Warning "Province boundaries could not be downloaded; generating marker-only map data. $($_.Exception.Message)"
}
$boundaryByName = @{}
if ($geo) {
    foreach ($f in $geo.features) {
        $n = $f.properties.name
        if ($n) { $boundaryByName[$n] = $f }
    }
}

# The source GeoJSON uses these two alternative province labels.
$boundaryNameAliases = @{
    "Afyonkarahisar" = "Afyon"
    "Hakkâri" = "Hakkari"
}

$items = @()
foreach ($section in $sections) {
    if ($section -notmatch '^### ([^—\r\n]+) — (.+?)[\r\n]+([\s\S]*)$') { continue }
    $provName = $Matches[1].Trim()
    $attrName = $Matches[2].Trim()
    $body = $Matches[3]

    if (-not $provinces.ContainsKey($provName)) {
        Write-Warning "Unknown province: $provName"
        continue
    }
    $meta = $provinces[$provName]

    $image = $null
    if ($body -match '!\[[^\]]*\]\(([^\)]+)\)') { $image = $Matches[1] }

    $desc = $null
    if ($body -match '(?m)^([^\r\n#>!\[][^\r\n]+(?:\r?\n(?![#\r\n>!\[])[^\r\n]+)*)') {
        $desc = ($Matches[1] -replace '\s+', ' ').Trim()
    }
    if (-not $desc) { $desc = "$attrName, $provName ilinin öne çıkan tarihî ve kültürel ziyaret noktalarından biridir." }
    if ($desc.Length -gt 420) { $desc = $desc.Substring(0, 417) + "..." }

    $boundary = $boundaryByName[$provName]
    if (-not $boundary -and $boundaryNameAliases.ContainsKey($provName)) {
        $boundary = $boundaryByName[$boundaryNameAliases[$provName]]
    }
    $boundaryJson = "null"
    if ($boundary) {
        $boundaryJson = ($boundary | ConvertTo-Json -Depth 20 -Compress)
    }

    $img = if ($image) { $image } else { "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Turkey_relief_location_map.jpg/960px-Turkey_relief_location_map.jpg" }
    $attId = Slugify $attrName
    $cat = Infer-Category $attrName

    $items += [pscustomobject]@{
        provName = $provName
        meta = $meta
        attrName = $attrName
        attId = $attId
        desc = $desc
        img = $img
        cat = $cat
        boundaryJson = $boundaryJson
    }
}

Write-Host "Built $($items.Count) destinations"

$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine('/* ============================================================')
[void]$sb.AppendLine('   TURKIYE 81 IL - turkiye-81-il-gezi-rehberi.md dosyasindan uretildi')
[void]$sb.AppendLine('   Yeniden uretmek icin: powershell -File scripts/build-turkiye-data.ps1')
[void]$sb.AppendLine('   ============================================================ */')
[void]$sb.AppendLine("")
[void]$sb.AppendLine("const TURKIYE_81 = [")

for ($i = 0; $i -lt $items.Count; $i++) {
    $it = $items[$i]
    $m = $it.meta
    $comma = if ($i -lt $items.Count - 1) { "," } else { "" }
    $descEn = $it.desc

    [void]$sb.AppendLine("  {")
    [void]$sb.AppendLine("    id: `"$($m.id)`",")
    [void]$sb.AppendLine("    name: { en: `"$($m.en)`", tr: `"$($it.provName)`" },")
    [void]$sb.AppendLine("    region: { en: `"$($m.regionEn)`", tr: `"$($m.regionTr)`" },")
    [void]$sb.AppendLine("    category: `"sehir`",")
    [void]$sb.AppendLine("    lat: $($m.lat),")
    [void]$sb.AppendLine("    lng: $($m.lng),")
    [void]$sb.AppendLine("    image: `"$(Escape-Js $it.img)`",")
    [void]$sb.AppendLine("    description: {")
    [void]$sb.AppendLine("      en: `"$(Escape-Js $descEn)`",")
    [void]$sb.AppendLine("      tr: `"$(Escape-Js $it.desc)`"")
    [void]$sb.AppendLine("    },")
    if ($it.boundaryJson -ne "null") {
        [void]$sb.AppendLine("    boundaryGeoJSON: $([string]$it.boundaryJson),")
    }
    [void]$sb.AppendLine("    attractions: [")
    [void]$sb.AppendLine("      {")
    [void]$sb.AppendLine("        id: `"$($it.attId)`",")
    [void]$sb.AppendLine("        name: { en: `"$(Escape-Js $it.attrName)`", tr: `"$(Escape-Js $it.attrName)`" },")
    [void]$sb.AppendLine("        description: { en: `"$(Escape-Js $descEn)`", tr: `"$(Escape-Js $it.desc)`" },")
    [void]$sb.AppendLine("        lat: $($m.lat),")
    [void]$sb.AppendLine("        lng: $($m.lng),")
    [void]$sb.AppendLine("        category: `"$($it.cat)`",")
    [void]$sb.AppendLine("        image: `"$(Escape-Js $it.img)`"")
    [void]$sb.AppendLine("      }")
    [void]$sb.AppendLine("    ],")
    [void]$sb.AppendLine("    itinerary: []")
    [void]$sb.AppendLine("  }$comma")
}

[void]$sb.AppendLine("];")

$utf8NoBom = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllText($outPath, $sb.ToString(), $utf8NoBom)
Write-Host "Wrote $outPath"
