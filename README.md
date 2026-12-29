# Classroom Setup

Draw a classroom to scale, add real furniture, plan each space, and check that everyone can get around.

Site: https://cap136.github.io/ClassroomSetup/

PIN version: https://cap136.github.io/ClassroomSetup/private/

## What it does

- **Quick setup:** room size and shape, doors, windows, outlets, internet jacks, whiteboards and sinks for each wall, plus a starting furniture layout. Makes the room to scale.
- **Item bank:** common classroom items. Branded items use the size on the linked listing (checked December 2026). Items marked "Common size" are typical sizes, not one product. Names, sizes and pictures can be changed right on the card.
- **Add by link:** paste a product link and the site reads the name, picture and size. If the page has no size it uses a common size and a generic shape, and says so.
- **Search stores:** School Outlet, Flash Furniture, ECR4Kids and Guidecraft (change the list in `config.js`). Also has shortcuts for used and school surplus listings.
- **Create:** dozens of shapes, or draw your own on the plan. Add a photo and measurements.
- **Grab button** (Settings): a bookmark that sends any store page to the site, for stores that block page readers.
- **Room editor:** drag, resize, turn, rename in place, color, group, line up, lock, copy, undo with history. Draw spaces, boundary lines, walls, power cords and internet cables. Tap a wall's length to type its exact size.
- **Public places:** restroom stalls, sinks, urinals, water fountains, lockers, reception desks, waiting chairs, lunch tables, vending machines, bleachers, parking, exit signs and more, in the item bank and in Build. Ready-made restrooms, lobby, waiting room, meeting room, lunch room and others are in Build, Rooms.
- **Build:** a build mode beside Furniture, with ready-made rooms (plain rooms, school, barn, house, lofts), walls, half walls, fences, doors and windows, stairs and ramps, posts, beams, barn and kitchen parts, and floors. Tap to drop one in an open spot or drag it onto the plan. Rooms have real walls: drag a side to stretch, and doors and windows slide along any inside or outside wall. Any space can turn its walls on or off in its edit box. Room sizes and stair steps are common starting points, not a building plan.
- **Sections:** lockers, cubbies, shelves, tubs and carpets with squares can have any number of sections. Use + and −, type a number, or drag a side. The size and name are worked out from the real item. Turn off the drag setting on an item to stretch it instead.
- **Moving the view:** drag empty floor to slide the plan any direction. Hold the space bar and drag (or use Move view) to slide it from on top of furniture. Shift and drag draws a selection box.
- **Lock positions:** holds the whole room still. Dragging anywhere, even on top of furniture, draws a box to pick things so you can group them. Nothing moves until you tap Unlock. The lock is saved with the room. Two fingers, scrolling, the space bar or Move view still slide the view.
- **Sides:** drag a whole side of a space, an item, or the room (Room walls) to resize. Double-tap a side to add a corner.
- **Groups:** Group space ties a space to everything in it, so dragging any piece moves it all. The Group menu can do every space at once. Double-tap one piece to work on just that one. Small groups (desk and chair) stay together inside a grouped space.
- **Close-ups:** open one space (Close-ups button, or Open close-up on a space) to plan the small things in it: visuals, communication, sensory tools, calm tools, work bins and supplies. They show only in the close-up, never on the whole room. They move, turn, copy and delete with their space, and things sitting on a table move with the table. "Only show in the close-up" in an item's edit box switches any item either way. Each close-up also has its materials checklist and notes, and prints on its own page.
- **Check room:** overlaps, blocked doors and outlets, cords across doorways, and where a 3 ft wide path reaches. A planning help, not an official ADA or fire inspection.

## Saving

Rooms save in the browser. **Share** makes a link that carries a whole room to another device or person. Settings has a backup file.

### Connect a Google Sheet

Makes a phone and a computer match.

1. Make a Google Sheet named **Classroom Setup**. Extensions, Apps Script. Paste [`connect/classroom-connect.gs`](connect/classroom-connect.gs) as Code.gs.
2. Run **setup** once and allow it.
3. Deploy, New deployment, Web app. Execute as **Me**, Who has access **Anyone**. Copy the Web app URL.
4. Put it in `config.js` (`api: '...'`), or paste it in Settings on the site.

Use the same sync code (Settings) on each device. Keep student names and information out of room notes.

## PIN version (`private/`)

Same planner, same code, but nothing shows until the PIN is typed.

- Rooms, notes, photos and the item bank are scrambled (AES-GCM, key made from the PIN) before they are saved, shared, backed up or sent to a sheet. The PIN is not saved anywhere and is not in this repo.
- There is no reset. A forgotten PIN means the locked rooms cannot be opened.
- Share links and backup files open only with the PIN they were made with.
- Locks on close, on refresh, with the Lock button, and after 15 minutes without use (change it in Settings).
- Each device keeps its own locked rooms. To match a phone and a computer, connect a sheet and use the same sync code and PIN on both.
- A short PIN can be guessed by someone who has a locked file or link and time to try. Use a longer mix for anything sensitive.
- Rooms in the regular version are separate and not locked until they are moved over.

## Files

| File | What it holds |
| --- | --- |
| `config.js` | Sheet link, page reader, store list |
| `js/bank.js` | Starter items and sizes |
| `js/shapes.js` | Top-view drawings |
| `js/find.js` | Reads product pages and works out sizes |
| `js/details.js` | Close-ups: the small item bank, drawings, and what moves with what |
| `js/core.js` | Saving, sync, geometry, drawing a room |
| `js/sections.js` | Adding and removing sections |
| `js/build.js` | Build mode: quick rooms, stairs, doors, parts, floors |
| `js/public.js` | Public places: restrooms, water fountains, halls, offices, lunch room, gym, parking, and their ready-made rooms |
| `js/setup.js` | Quick setup and room checks |
| `js/editor.js` | The room editor |
| `js/lock.js` | PIN screen, locking and unlocking (PIN version only) |
| `private/index.html` | The PIN version's page |
| `js/app.js` | Pages, item finder, printing, sharing |
| `connect/classroom-connect.gs` | Google Sheet backend |
