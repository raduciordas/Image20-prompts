$ErrorActionPreference = 'Stop'
$cli = 'C:\Users\uia53985\.codex\skills\sora\scripts\sora.py'
$base = 'C:\Users\uia53985\OneDrive - Aumovio SE\Documents\New project\tmp\sora-workflow'

if (-not $env:OPENAI_API_KEY) {
  throw 'OPENAI_API_KEY is not set in this shell.'
}

# 1) Create initial shot
py $cli create --model sora-2 --size 1280x720 --seconds 4 --prompt-file "$base\01-create.txt" --no-augment --json-out "$base\01-create.live.json"

# Read created video id from JSON
$create = Get-Content "$base\01-create.live.json" | ConvertFrom-Json
$videoId = $create.id
if (-not $videoId) { throw 'Create response did not include a video id.' }

# 2) Poll until complete and download video
py $cli poll --id $videoId --download --out "$base\01-create.mp4" --json-out "$base\01-create.final.json"

# 3) Edit with one targeted change
py $cli edit --id $videoId --prompt-file "$base\02-edit.txt" --no-augment --json-out "$base\02-edit.live.json"
$edit = Get-Content "$base\02-edit.live.json" | ConvertFrom-Json
$editId = $edit.id
if ($editId) {
  py $cli poll --id $editId --download --out "$base\02-edit.mp4" --json-out "$base\02-edit.final.json"
}

# 4) Extend timeline
py $cli extend --id $videoId --seconds 8 --prompt-file "$base\03-extend.txt" --no-augment --json-out "$base\03-extend.live.json"
$extend = Get-Content "$base\03-extend.live.json" | ConvertFrom-Json
$extendId = $extend.id
if ($extendId) {
  py $cli poll --id $extendId --download --out "$base\03-extend.mp4" --json-out "$base\03-extend.final.json"
}

# 5) Management operations
py $cli status --id $videoId --json-out "$base\status.$videoId.json"
py $cli download --id $videoId --variant thumbnail --out "$base\$videoId.thumbnail.webp"
py $cli download --id $videoId --variant spritesheet --out "$base\$videoId.spritesheet.jpg"
py $cli list --limit 10 --order desc --json-out "$base\list.recent.json"

Write-Host "Workflow complete. Primary video id: $videoId"
