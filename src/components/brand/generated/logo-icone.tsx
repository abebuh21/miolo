import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgLogoIcone = (props: SvgProps) => (
  <Svg
    width={512}
    height={512}
    viewBox="0 0 512 512"
    fill="none"
    {...props}
  >
    <G clipPath="url(#clip0_39_609)">
      <Path
        d="M396 0H116C51.935 0 0 51.935 0 116V396C0 460.065 51.935 512 116 512H396C460.065 512 512 460.065 512 396V116C512 51.935 460.065 0 396 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M172 388C150 388 142 376 142 358V300C108 292 100 246 124 224C122 178 180 150 232 166C248 171.333 264 171.333 280 166C332 150 390 178 388 224C412 246 404 292 370 300V358C370 376 362 388 340 388H172Z"
        fill="#C98B52"
        strokeWidth={22}
        strokeLinejoin="round"
        stroke="#C98B52"
      />
      <Path
        d="M180.4 377.2C160.6 377.2 153.4 366.4 153.4 350.2V298C122.8 290.8 115.6 249.4 137.2 229.6C135.4 188.2 187.6 163 234.4 177.4C248.8 182.2 263.2 182.2 277.6 177.4C324.4 163 376.6 188.2 374.8 229.6C396.4 249.4 389.2 290.8 358.6 298V350.2C358.6 366.4 351.4 377.2 331.6 377.2H180.4Z"
        fill="#F3DFC1"
      />
      <Path
        d="M226 280C230.418 280 234 276.418 234 272C234 267.582 230.418 264 226 264C221.582 264 218 267.582 218 272C218 276.418 221.582 280 226 280Z"
        fill="#4A2C1F"
      />
      <Path
        d="M276 276C282.667 266.667 289.333 266.667 296 276"
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#4A2C1F"
      />
      <Path
        d="M236 294C249.333 306 262.667 306 276 294"
        strokeWidth={8}
        strokeLinecap="round"
        stroke="#4A2C1F"
      />
      <Path
        opacity={0.85}
        d="M204 300C210.627 300 216 296.418 216 292C216 287.582 210.627 284 204 284C197.373 284 192 287.582 192 292C192 296.418 197.373 300 204 300Z"
        fill="#EBC0B2"
      />
      <Path
        opacity={0.85}
        d="M308 300C314.627 300 320 296.418 320 292C320 287.582 314.627 284 308 284C301.373 284 296 287.582 296 292C296 296.418 301.373 300 308 300Z"
        fill="#EBC0B2"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_39_609">
        <Rect width={512} height={512} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgLogoIcone;
