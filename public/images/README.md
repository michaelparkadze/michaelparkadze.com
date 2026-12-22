Photographs used by the galleries in `content/blog`, one directory per post
slug. Reference them from MDX as `/images/<slug>/<file>`; the directory name is
part of the public URL.

Square crops look best: the gallery renders every picture in a square frame and
covers it, so a tall photograph loses its top and bottom. Where that would cut
somebody's head off, pass `focus="top"` on the `<Photo>`. For a wide group
shot, pass `wide` instead and it keeps its own shape.
