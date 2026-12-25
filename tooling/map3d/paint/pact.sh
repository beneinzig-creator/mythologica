cd /private/tmp/claude-501/s/004331955375/scratchpad/anim; W=/Users/beneinzig/Desktop/Mythologica/.worktrees/mapwukong; r=$1; shift
for k in "$@"; do n=${r}_$k; ffmpeg -v error -y -i s_$n.png -vf scale=2048:1024:flags=area,format=rgba -f rawvideo s_$n.raw
ffmpeg -v error -y -i pl/$n.png -vf format=rgba,scale=256:256:flags=area -f rawvideo still_$n.raw
./act8 s_$n.raw - still_$n.raw out/$n > out/$n.json 2> out/$n.log
ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2048x1024 -i out/$n.rgba -filter_complex "format=rgba,split[a][b];[a]alphaextract,scale=1536:768:flags=area[k];[b]format=gbrp,scale=1536:768:flags=area,curves=all='0/0 0.35/0.32 0.7/0.60 1/0.86'[c];[c][k]alphamerge,format=rgba" -frames:v 1 -c:v libwebp -quality 84 $W/art/game/map3d/$r/act_$k.webp
ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s 512x512 -i out/$n.flow -frames:v 1 -c:v libwebp -lossless 1 -compression_level 6 $W/art/game/map3d/$r/way_$k.webp; mkdir -p $W/art/map3d/$r/acts; cp out/$n.json $W/art/map3d/$r/acts/$k.json; echo $n $(cut -c1-60 out/$n.json) $(cat out/$n.log); rm -f s_$n.raw; done
