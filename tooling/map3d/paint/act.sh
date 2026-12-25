cd /private/tmp/claude-501/s/004331955375/scratchpad/anim; W=/Users/beneinzig/Desktop/Mythologica/.worktrees/mapwukong; r=$1; shift; mkdir -p out $W/art/game/map3d/$r
for n in "$@"; do F=$W/art/map3d/$r/foes/${n}
for p in s m; do ffmpeg -v error -y -i ${p}_$n.png -vf scale=2048:1024:flags=area,format=rgba -f rawvideo ${p}_$n.raw; done
ffmpeg -v error -y -i ${F}_l.png -i ${F}_lm.png -filter_complex "[1]format=gray,scale=256:256:flags=area[m];[0]format=rgba,scale=256:256:flags=area[a];[a]split[x][y];[x]alphaextract[xa];[xa][m]blend=all_mode=multiply[z];[y][z]alphamerge" -f rawvideo -pix_fmt rgba still_$n.raw
./act s_$n.raw m_$n.raw still_$n.raw out/$n > out/$n.json 2> out/$n.log
ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2048x2048 -i out/$n.rgba -filter_complex "format=rgba,split[a][b];[a]alphaextract,scale=1536:1536:flags=area[k];[b]format=gbrp,scale=1536:1536:flags=area,curves=all='0/0 0.35/0.33 0.7/0.62 1/0.84'[c];[c][k]alphamerge,format=rgba" -frames:v 1 -c:v libwebp -quality 84 $W/art/game/map3d/$r/act_$n.webp
ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s 512x1024 -i out/$n.flow -frames:v 1 -c:v libwebp -lossless 1 -compression_level 6 $W/art/game/map3d/$r/way_$n.webp; echo $n $(cat out/$n.json) ; rm -f s_$n.raw m_$n.raw; done
