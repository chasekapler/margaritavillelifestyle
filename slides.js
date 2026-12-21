// x, y, w are percentages of the photo; tail is where the pointer sits along the
// bubble (0-100), and up:true puts it on the top edge.
window.SLIDES = [
  { src: "images/lobby-bar.webp", w: 1000, h: 763, alt: "A couple laughing over colorful drinks at a bright resort bar", lines: [
    { audio: "audio/lobby-bar-1.mp3", text: "You said one drink.", x: 6, y: 15, w: 25, tail: 80 },
    { audio: "audio/lobby-bar-2.mp3", text: "This is one drink. It's just very blue.", x: 67, y: 6, w: 28, tail: 12 } ] },
  { src: "images/beach-chairs.webp", w: 836, h: 470, alt: "A couple smiling at each other from beach chairs, frozen drinks between them", lines: [
    { audio: "audio/beach-chairs-1.mp3", text: "Did we bring the kids?", x: 2, y: 3, w: 20, tail: 88 },
    { audio: "audio/beach-chairs-2.mp3", text: "Somebody's holding those floats.", x: 44, y: 3, w: 24, tail: 88 } ] },
  { src: "images/golf-cart.webp", w: 1000, h: 563, alt: "A couple in sun hats riding in a golf cart", lines: [
    { audio: "audio/golf-cart-1.mp3", text: "Do you know where we're going?", x: 27, y: 5, w: 27, tail: 90 },
    { audio: "audio/golf-cart-2.mp3", text: "Not since Tuesday.", x: 73, y: 78, w: 24, tail: 30, up: true } ] },
  { src: "images/toast.webp", w: 1000, h: 667, alt: "Friends raising glasses around a waterfront bar", lines: [
    { audio: "audio/toast-1.mp3", text: "To doing absolutely nothing!", x: 4, y: 8, w: 25, tail: 85 },
    { audio: "audio/toast-2.mp3", text: "We did nothing yesterday.", x: 40, y: 8, w: 24, tail: 70 },
    { audio: "audio/toast-3.mp3", text: "And we weren't finished.", x: 73, y: 8, w: 24, tail: 25 } ] },
];
