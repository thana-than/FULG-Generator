## Fucked Up Little Guy
**See live: [fuckeduplittleguy.com](https://fuckeduplittleguy.com)**

[Made by Than](https://thanathan.com) | [GitHub](https://github.com/thana-than/FULG-Generator) | [Trailer](https://www.youtube.com/watch?v=KYT9zd8qjyg) 

## WTFulg?
The Fucked Up Little Guy (FULG) site is my fucked up little experiment in random generation and site design. Names, descriptions, body parts, and card backgrounds are randomly selected to make a unique card every draw. There are over **5,587,000 combinations** of unique cards.

## Body Parts
There are 5 image body types: `torso`, `l_arm`, `r_arm`, `legs`, `head`. They sit in their respective subfolders within the `parts` directory.
The generation always starts by selecting a random torso, then recurse through all joints to complete the body. Part bindings are only when the project is rebuilt.
See the [To Contribute](#-To-Contribute) section for instructions on how to build and test.

#### Body Part Creation:
1. Create a png of your body part. Can be whatever size you want for that body part but note the card working space size is `630x880`
2. Place image in `parts/[body-part-name]` (ie. `parts/torso`, `parts/l_arm`, etc.) **Name must be unique!**
3. Place a json metadata file with the same name as your png, with the following structure:
##### Example: `parts/belly.json`:
*Each `joints` item corresponds to the position of where that joint type should connect to.*
```json
{
	"joints": {
		"head": {
			"x": 315.0,
			"y": 375.0
		},
		"l_arm": {
			"x": 247.0,
			"y": 408.0
		},
		"legs": {
			"x": 315.0,
			"y": 580.0
		},
		"r_arm": {
			"x": 382.0,
			"y": 408.0
		}
	},
	"type": "torso"
}
```
`type`: The body part type.

`joints`: positions (in pixels) to place the root of other body parts (of the given type). Every joint is optional - **HOWEVER** body parts that AREN'T torso require the `root` joint to determine how to pivot the image:

`vibes`: Not required and unused. If you see this in a file, ignore it!
##### Example: `parts/head1.json`:
*`joints.root` maps to where the neck will meet other parts `joints.head`.*
```json
{
	"joints": {
		"root": {
			"x": 302.0,
			"y": 301.0
		}
	},
	"type": "head"
}
```

## Background Creation
Uses a similar setup to body part images and sit in the `parts/background` directory, however the matching json metadata only requires denoting "background" type:
##### Example: `parts/ocean.json`:
```json
{ "type": "background" }
```
#### A notes on background creation:
Background presentation is a bit fickle as the image is warped to avoid seams when presenting the card in layered 3d. I would recommend padding with larger image dimensions such as `1280x800` to ensure the focal point of the background doesn't appear too distorted.

## Word Bank
FULG uses [Tracery](https://tracery.io/) to randomly generate card names and descriptions.
The word bank exists on this [Google Sheets Link](https://docs.google.com/spreadsheets/d/1CSLWxx2G-DMfz86OeVg5sdQ9WHRaZHk6DobeGzLtrXk/edit?usp=sharing).
Anyone can view this bank, but only users with explicit permission can edit.

## To Contribute
1. Fork this Repository.
2. Run `npm install` in the project directory to install required packages.
3. Run `npm start` to build a local version of the project.
4. Follow the instructions above to create [backgrounds](#-background-creation) and [body parts](#-body-part-creation)
5. [Test your image parts!](#-test-mode)
7. Submit the update as a pull request for approval :)

## Test Mode
Test mode allows you to always draw the parts you specify for faster testing.
Add a `testparts.json` to the projects root folder to specify the part and image name:
##### Example `testparts.json`
*Will ensure that the `parts/head/alien.png` and `parts/torso/belly.png` always appear in test mode.*
```json
{
  "head": "alien",
  "torso": "belly"
}
```
Run `npm test` to build the game and ensure your images are working properly.
