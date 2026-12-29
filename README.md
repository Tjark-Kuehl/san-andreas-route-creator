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
