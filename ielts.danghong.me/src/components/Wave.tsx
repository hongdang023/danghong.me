/** Three-layer sea at the foot of every page: the closing frame of the Nemo12 class videos. Decorative. */
const LAYERS: [string, number, number][] = [["#DFF0F6", 34, 0], ["#9FCFE2", 78, -170], ["#003151", 122, -350]];

export default function Wave() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 170" preserveAspectRatio="xMidYMax slice" className="-mb-px block h-[120px] w-full sm:h-[170px]">
      {LAYERS.map(([fill, y, x]) => (
        <path key={fill} fill={fill} d={`M${x} ${y}q180 -52 360 0t360 0t360 0t360 0t360 0V170H${x}Z`} />
      ))}
    </svg>
  );
}
