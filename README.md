[![San Andreas route creator](header.jpg)](https://tjark-kuehl.github.io/san-andreas-route-creator/)

# San Andreas route creator

Draw routes on the map of San Andreas. They follow the game's own road network or run in straight lines.
**[Open the route creator](https://tjark-kuehl.github.io/san-andreas-route-creator/)**

- Click the map to add points, drag a point to move it, right-click a point to delete it.
- **Save all routes** writes them as text, **Open file** loads them again.
- **Save selected as x y z** writes the finished line, one point in game coordinates per line.

Everything runs in the browser. Your routes stay on your computer.

New routes are named after the streets they start and end on. The street names in `streets.js` come from the
[OwlGaming MTA server](https://github.com/OwlGamingCommunity/MTA) (GPL-2.0, see `LICENSE-streets.txt`) and are fan-made; where there is
no street name, the game's own district name is used.

To publish: Settings > Pages > Deploy from a branch > `main`, folder `/ (root)`.

Fan-made, not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.

## Editing points

Click a numbered point or choose it in **Waypoint**. Clear **Height (Z)** to
let the editor infer elevation. At a bridge, choose a nearby road by height
and horizontal distance, then press **Snap point to road** to replace all
three coordinates. The menu groups nearby nodes within 60 m by elevation.
The optional snap checkbox applies to new and dragged points.

**Duplicate** creates an independent copy. Use **Turn around** on the copy
to plan the return trip. Road paths are recalculated in the new direction.

## JSON v1

**Save all as JSON** writes a UTF-8 file with the editable points and complete
calculated paths. **Open file** merges routes by name, replacing matching
routes. Undo restores the previous set. The TXT and XYZ buttons still write
their original formats.

A complete example with a straight segment follows.

~~~json
{
  "version": 1,
  "routes": [{
    "name": "sample",
    "mode": "straight",
    "waypoints": [[10, 20, 3], [13, 24, 4]],
    "path": [[10, 20, 3], [13, 24, 4]],
    "distance": 5
  }]
}
~~~

- Each route has a unique name using ASCII letters, digits and underscores.
- Waypoints are ordered game coordinates [x,y] or [x,y,z]. Keep at least two.
- For "road", path contains the ordered [x,y,z] nodes along the calculated
  roads. For "straight", each point gets its explicit height or the nearest
  road node's height. Coordinates retain full precision.
- Distance is horizontal path length in metres. All numbers must be finite.
- JSON export rejects incomplete or disconnected paths and consecutive duplicate points.
  Distinct anchors sharing a road node trigger a warning and remain in the file.
  JSON import checks the saved path against this map and
  distance within 1 mm. A mismatch leaves the open routes untouched.

Run the format tests with Node.js 22 using `node --test route.test.js`.
