const siteAbout = [
  {
    "type": "text",
    "title": "<strong>ABOUT ME</strong>",
    "content": [
      "<div class='about-bio'><span class='about-head' role='img' aria-label='A drawing of my head'></span><p>i'm Zuri, a sophomore at Carnegie Mellon University!&nbsp;&nbsp;&nbsp;&nbsp;<img class='about-pinap' src='assets/sprites/pinap.webp' alt='Pinap Berry'><a href='https://pokemondb.net/pokedex/herdier'><img class='about-herdier' src='https://img.pokemondb.net/sprites/black-white/anim/normal/herdier.gif' alt='Herdier'></a></p><p>my favorite pastime is brainstorming unique tools, transforming preexisting hardware, and bringing things to life</p><p>i hope to work in the field of firmware security/reverse engineering...i love hardware+software synthesis, thinking outside the box, and learning new things!</p><p>i like things that are fun, clever, useful, and silly</p></div>",
      "<br><i>&gt (learn more about me below :D)</i>",
      "<br>",
      "<div class='about-social'>",
      "<a href='https://github.com/zuri2102' target='_blank' rel='noopener noreferrer' style='color: #ff4c00;'>GitHub</a>",
      " | ",
      "<a href='https://www.linkedin.com/in/zuriye/' target='_blank' rel='noopener noreferrer' style='color: #ff4c00;'>LinkedIn</a>",
      " | ",
      "<a href='mailto:zuriye45@gmail.com' style='color: #ff4c00;'>Email</a>",
      "</div>"
    ].join("\n")
  },
  {
    "type": "code",
    "title": "Education",
    "language": "education.asm",
    "content": [
      "<span class='asm-label'>SCHOOL</span>     <span class='asm-directive'>.ORG</span>    <span class='asm-hex'>$2025</span>              <span class='asm-comment'>;Carnegie Mellon University</span>",
      "                                            <span class='asm-comment'>;Electrical & Computer Engineering + Robotics</span>",
      "                                            <span class='asm-comment'>;GPA: 3.91/4.0</span>",
      "           <span class='asm-directive'>.ORG</span>    <span class='asm-hex'>$2028</span>              <span class='asm-comment'>;graduation</span>",
      "",
      "<span class='asm-label'>COURSES</span>    <span class='asm-directive'>.DW</span>     <span class='asm-hex'>$18213</span>             <span class='asm-comment'>;Computer Systems</span>",
      "           <span class='asm-directive'>.DW</span>     <span class='asm-hex'>$18240</span>             <span class='asm-comment'>;Structure and Design of Digital Systems</span>",
      "           <span class='asm-directive'>.DW</span>     <span class='asm-hex'>$18220</span>             <span class='asm-comment'>;Electronic Devices and Analog Circuits</span>",
      "           <span class='asm-directive'>.DW</span>     <span class='asm-hex'>$16385</span>             <span class='asm-comment'>;Computer Vision</span>",
      "           <span class='asm-directive'>.DW</span>     <span class='asm-hex'>$15122</span>             <span class='asm-comment'>;Principles of Imperative Computation</span>",
      "           <span class='asm-directive'>.DW</span>     <span class='asm-hex'>$21127</span>             <span class='asm-comment'>;Concepts of Mathematics</span>",
      "           <span class='asm-directive'>.DW</span>     <span class='asm-hex'>$21241</span>             <span class='asm-comment'>;Matrices and Linear Transformations</span>",
      "           <span class='asm-directive'>.DW</span>     <span class='asm-hex'>$21254</span>             <span class='asm-comment'>;Linear Algebra and Vector Calculus</span>",
    ].join("\n")
  },
  {
    "type": "text",
    "title": "",
    "content": [
      "<div class='about-pokemon'><a href='https://pokemondb.net/pokedex/shinx'><img src='https://img.pokemondb.net/sprites/black-white/anim/normal/shinx.gif' alt='Shinx'></a></div>"
    ].join("\n")
  },
  {
    "type": "code",
    "title": "Skills",
    "language": "skills.c",
    "content": [
      "<span class='code-keyword'>#include</span> &lt;assert.h&gt;",
      "<span class='code-keyword'>#include</span> \"zuri.h\"",
      "",
      "<span class='code-keyword'>const</span> Engineer_t <span class='code-variable'>ZURI</span> =",
      "{",
      "    .<span class='code-variable'>languages</span> =",
      "    {",
      "        <span class='code-string'>\"C\", \"Python\", \"Java\", \"ASM\",</span>",
      "        <span class='code-string'>\"R\", \"MATLAB\"</span>",
      "    },",
      "    .<span class='code-variable'>tools</span> =",
      "    {",
      "        <span class='code-string'>\"GDB\", \"Ghidra\", \"OpenCV\",</span>",
      "        <span class='code-string'>\"ROS2\", \"Linux\", \"Bash\", \"Git\", \"GitHub\"</span>",
      "    },",
      "    .<span class='code-variable'>cad</span> =",
      "    {",
      "        <span class='code-string'>\"Altium Designer\", \"KiCAD\",</span>",
      "        <span class='code-string'>\"OnShape\"</span>",
      "    },",
      "    .<span class='code-variable'>fabrication</span> =",
      "    {",
      "        <span class='code-string'>\"PCB assembly &amp; soldering\",</span>",
      "        <span class='code-string'>\"3D printing\", \"microcontrollers\"</span>",
      "    },",
      "};",
      "",
      "<span class='code-keyword'>static_assert</span>(<span class='code-keyword'>sizeof</span>(<span class='code-variable'>ZURI</span>) &gt; 0, <span class='code-string'>\"Ready to go! :D\"</span>);"
    ].join("\n")
  },
  {
    "type": "text",
    "title": "",
    "content": [
      "<div class='about-pokemon'><a href='https://pokemondb.net/pokedex/luxio'><img src='https://img.pokemondb.net/sprites/black-white/anim/normal/luxio.gif' alt='Luxio'></a></div>"
    ].join("\n")
  },
    {
    "type": "code",
    "title": "Interests",
    "language": "interests.gdb",
    "content": [
      "<span class='code-command'>$ gdb -q ./zuri</span>",
      "Reading symbols from ./zuri... done.",
      "",
      "<span class='code-command'>(gdb) watch curiosity &gt; 0</span>",
      "Hardware watchpoint 1: curiosity &gt; 0",
      "<span class='code-command'>(gdb) info breakpoints</span>",
      "<span class='code-header'>Num     Type           What</span>",
      "<span class='code-number'>1</span>       <span class='code-keyword'>breakpoint</span>     cybersecurity",
      "<span class='code-number'>2</span>       <span class='code-keyword'>breakpoint</span>     reverse-engineering",
      "<span class='code-number'>3</span>       <span class='code-keyword'>breakpoint</span>     embedded systems",
      "<span class='code-number'>4</span>       <span class='code-keyword'>breakpoint</span>     binary exploitation",
      "<span class='code-number'>6</span>       <span class='code-keyword'>breakpoint</span>     low-level systems",
      "<span class='code-number'>7</span>       <span class='code-keyword'>breakpoint</span>     microcontrollers",
      "<span class='code-number'>8</span>       <span class='code-keyword'>breakpoint</span>     aerospace engineering",
      "<span class='code-number'>9</span>       <span class='code-keyword'>breakpoint</span>     robotics"
    ].join("\n")
  },
  {
    "type": "text",
    "title": "",
    "content": [
      "<div class='about-pokemon'><a href='https://pokemondb.net/pokedex/luxray'><img src='https://img.pokemondb.net/sprites/black-white/anim/normal/luxray.gif' alt='Luxray'></a></div>"
    ].join("\n")
  },
  {
    "type": "code",
    "title": "Hobbies",
    "language": "hobbies.sv",
    "content": [
      "<span class='code-keyword'>module</span> <span class='code-variable'>hobbies</span> (",
      "   <span class='code-keyword'>input logic</span> <span class='code-variable'>free_time</span>,",
      "   <span class='code-keyword'>output logic</span> <span class='code-variable'>zuri_happy</span>",
      ");",
      "    <span class='code-keyword'>typedef enum</span>",
      "    {",
      "        <span class='code-state'>IDLE</span>, <span class='code-comment'>// 0: busy / doing homework</span>",
      "        <span class='code-comment'>// Current states</span>",
      "        <span class='code-state'>WHITTLING,</span>",
      "        <span class='code-state'>WOODWORKING,</span>",
      "        <span class='code-state'>COOKING,</span>",
      "        <span class='code-state'>PIANO,</span>",
      "        <span class='code-state'>POKEMON_WHITE_2,</span>",
      "        <span class='code-comment'>// Past states</span>",
      "        <span class='code-state'>AIRCRAFT_RESTORATION,</span>",
      "        <span class='code-state'>FLYING_RC_PLANES,</span>",
      "        <span class='code-state'>BALLET,</span>",
      "        <span class='code-state'>OIL_PAINTING,</span>",
      "        <span class='code-state'>CHARCOAL_SKETCH,</span>",
      "        <span class='code-state'>DIGITAL_ART</span>",
      "    } <span class='code-variable'>state_t</span>;",
      "   <span class='code-variable'>state_t</span> <span class='code-variable'>state</span>;",
      "   <span class='code-keyword'>assign</span> <span class='code-variable'>zuri_happy</span> = <span class='code-variable'>free_time</span> &amp;&amp; (<span class='code-variable'>state</span> != <span class='code-variable'>IDLE</span>);",
      "<span class='code-keyword'>endmodule</span>"
    ].join("\n")
  }
];
