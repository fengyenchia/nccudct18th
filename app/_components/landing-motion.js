export function startLanding() {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (x) => Math.min(1, Math.max(0, x)),
    smooth = (x) => {
      x = clamp(x);
      return x * x * (3 - 2 * x);
    };
  const lerp = (a, b, t) => a + (b - a) * t;
  const cleanups = [];
  let disposed = false;
  const frames = new Set(),
    timers = new Set();
  const requestAnimationFrame = (fn) => {
    const id = window.requestAnimationFrame((t) => {
      frames.delete(id);
      if (!disposed) fn(t);
    });
    frames.add(id);
    return id;
  };
  const setTimeout = (fn, delay) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      if (!disposed) fn();
    }, delay);
    timers.add(id);
    return id;
  };
  const listen = (target, type, fn, options) => {
    target.addEventListener(type, fn, options);
    cleanups.push(() => target.removeEventListener(type, fn, options));
  };
  const NativeObserver = window.ResizeObserver;
  class ResizeObserver extends NativeObserver {
    constructor(fn) {
      super(fn);
      cleanups.push(() => this.disconnect());
    }
  }
  const root = document.getElementById("inter-face-signal");
  if (!root) return;
  const stage = root.querySelector(".ifs-stage"),
    world = root.querySelector(".ifs-world");
  document.documentElement.style.overflowY = "auto";
  const manifesto = root.querySelector(".ifs-manifesto");
  const originalParagraphs = [...manifesto.querySelectorAll("p")].map(
    (p) => p.textContent,
  );
  const track = document.createElement("div");
  track.className = "ifs-intro-track";
  const scene = document.createElement("div");
  scene.className = "ifs-intro-scene";
  stage.parentNode.insertBefore(track, stage);
  track.append(scene);
  scene.append(stage);
  const scrubDistance = 1800;
  const manifestoStart = scrubDistance * 0.52 + 240;
  const word = root.querySelector(".ifs-word"),
    noise = root.querySelector(".ifs-noise");
  const glyphCanvas = word.querySelector(".ifs-word-particles");
  const glyphContext = glyphCanvas.getContext("2d");
  const designScale = 1024 / 1440;
  const imageX = (1024 - 742 * designScale) / 2;
  const imageY = (600 - 204 * designScale) / 2;
  // Original vector nodes from Figma Home, in reading order.
  const glyphSources = [
    {
      id: "608:87077",
      matrix: [1, 0, 0, 1, 3.4766845703125, 54.9637451171875],
      width: 37.85172653198242,
      height: 102.1291732788086,
      paths: [
        {
          windingRule: "NONZERO",
          data: "M 1.254753377322314 102.12917327880858 L 1.254753377322314 98.29448807500619 L 9.528283622155637 97.54563478568974 C 9.693841361064248 87.81044474979359 9.7766203084239 79.51702152036164 9.7766203084239 72.66537556366792 L 9.7766203084239 62.76233973774897 C 9.7766203084239 56.48740272002838 9.650273653943824 50.216770419260094 9.39758026707833 43.95044098845458 L 0 42.95626808591105 L 0 39.9866413652629 L 28.702482951172353 32.56259057088519 L 30.453909778936534 33.80208308665581 L 29.944167005756416 53.60816705175733 L 29.944167005756416 72.66537556366792 C 29.944167005756416 79.68056567174804 30.031303647006446 87.97398890118 30.205574962396547 97.54563478568974 L 37.85172653198242 98.29448807500619 L 37.85172653198242 102.12917327880858 L 1.254753377322314 102.12917327880858 Z M 19.422536638527735 20.180564788119543 C 16.416356667157274 20.180564788119543 13.86763952923221 19.22942674183548 11.776383822456342 17.327148186614632 C 9.685128115680474 15.424869631393786 8.643856642747496 13.031956467192607 8.652570208273547 10.14841208015858 C 8.661283773799598 7.264867693124554 9.702555229690782 4.850436792962047 11.776383822456342 2.905120303165832 C 13.850212415221902 0.9598038133696172 16.398929553146967 -0.008550716949980214 19.422536638527735 0.00005687838236360718 C 22.446143723908502 0.00866447371470743 25.038429270102093 0.9598025820432579 27.19939343291919 2.85347355034903 C 29.36035759573629 4.747144518654802 30.401630379670145 7.157273780180899 30.323208293587502 10.083856101790296 C 30.24478620750486 13.010438423399693 29.181730611994773 15.424869631393786 27.134042690244673 17.327148186614632 C 25.086354768494573 19.22942674183548 22.515852179949732 20.180564788119543 19.422536638527735 20.180564788119543 Z",
        },
      ],
    },
    {
      id: "608:87081",
      matrix: [1, 0, 0, 1, 41.328369140625, 99.63720703125],
      width: 103.29496002197266,
      height: 101.52227783203125,
      paths: [
        {
          windingRule: "NONZERO",
          data: "M 0 101.35444312280627 L 18.272346148647447 6.985068218771937 L 34.66256395520809 0 L 19.827720772331606 62.51697129588722 C 29.369075188496502 42.642033888494865 38.853791794877395 27.535697201774095 48.28186934498874 17.197974780314947 C 57.70994689510009 6.860252358855799 66.73284310337027 1.6956958566904876 75.35055921628481 1.7043034520812672 C 79.60277915133669 1.7043034520812672 83.05334871335997 3.094434289271722 85.70227257667543 5.874687652199648 C 88.35119643999089 8.654941015127573 89.67565961813416 12.373421358168045 89.67565961813416 17.030130220479023 C 89.67565961813416 19.646839123078674 89.0395705702087 23.339499783514537 87.76738998138671 28.10810758431273 L 86.055177561623 35.26102036292059 L 80.8793109095434 56.048360758178596 L 79.15402534947829 62.684815855723144 C 77.42873932198111 69.50203151103777 76.56610199532278 74.72683095515785 76.56610199532278 78.3592360441264 C 76.56610199532278 82.00024872006847 77.19783153799148 84.92683506335676 78.46129849176883 87.13898707036986 C 79.72476544554618 89.35113907738297 81.39341561089302 90.45722446975309 83.46724423558321 90.45722446975309 C 87.02237897624906 90.45722446975309 92.71233396955562 86.25240869041428 100.53711575955192 77.84278821367403 L 103.29496002197267 80.23140375726548 L 101.56967446190755 82.10355176918267 C 95.01707326073323 89.71266604172337 90.18975543827432 94.85140346852998 87.08772629209436 97.51975789297069 C 83.97698327715372 100.1881123174114 81.101508797945 101.52227783203125 78.46129849176883 101.52227783203125 C 74.89745019396369 101.52227783203125 71.87819937317491 99.73620969165985 69.40354680845596 96.16405771150586 C 66.928894243737 92.58329814437836 65.69593228824483 88.12456285896333 65.70464585390502 82.78785401008192 C 65.70464585390502 79.15544892111336 66.39301001223855 73.76279198823048 67.76975328673203 66.60988044094898 L 74.5009845906115 30.483799126348643 C 75.41590894719583 24.811393769837167 75.87337513761332 20.838994228552043 75.87337513761332 18.566589112724365 C 75.87337513761332 16.18228521232527 75.24163562306033 14.366081051725129 73.97816866928298 13.117979786197768 C 72.71470171550563 11.861270856739 70.98941685658865 11.232917623335984 68.80231198908767 11.232917623335984 C 60.872967513419866 11.232917623335984 51.10070289819961 19.63823215176835 39.48552063639798 36.44886613393855 C 33.85655711523124 44.514182516075245 29.19915833130926 52.493424875466395 25.513320233554047 60.3865895181329 C 21.836195692938126 68.2797541607994 17.697252000697024 79.21140254608345 13.09648946845213 93.18152913301638 L 11.554187985069364 97.77798180819687 L 0 101.35444312280627 Z",
        },
      ],
    },
    {
      id: "608:87078",
      matrix: [1, 0, 0, 1, 131.134765625, 48.00457763671875],
      width: 72.69727325439453,
      height: 122.72278594970703,
      paths: [
        {
          windingRule: "NONZERO",
          data: "M 20.781856475117177 51.10329233715587 L 0 51.10329233715587 L 0 30.58708613645535 L 10.390933223500944 30.58708613645535 L 10.390933223500944 20.5162012753953 L 20.781856475117177 20.5162012753953 L 20.781856475117177 0 L 41.55064978126132 0 L 41.55064978126132 20.5162012753953 L 31.15971655776038 20.5162012753953 L 31.15971655776038 30.58708613645535 L 72.69727325439453 30.58708613645535 L 72.69727325439453 51.10329233715587 L 41.55064978126132 51.10329233715587 L 41.55064978126132 102.20658467431174 L 51.9284899201351 102.20658467431174 L 51.9284899201351 91.9420220361682 L 72.69727325439453 91.9420220361682 L 72.69727325439453 112.4582233115635 L 62.31943311552076 112.4582233115635 L 62.31943311552076 122.72278594970703 L 31.15971655776038 122.72278594970703 L 31.15971655776038 112.4582233115635 L 20.781856475117177 112.4582233115635 L 20.781856475117177 51.10329233715587 Z",
        },
      ],
    },
    {
      id: "608:87079",
      matrix: [1, 0, 0, 1, 203.83203125, 91.8387451171875],
      width: 90.30305480957031,
      height: 53.207855224609375,
      paths: [
        {
          windingRule: "NONZERO",
          data: "M 73.19395311230436 28.766589717591813 L 28.924688210136512 28.766589717591813 C 29.64791418683897 31.521020161002774 31.43420306424075 33.75899064435057 34.28353918336659 35.48050963300347 C 37.13287530249243 37.202028621656375 41.18468734763889 38.06278803902493 46.43896752827103 38.06278803902493 C 50.23808235377215 38.06278803902493 53.81498993209316 37.546336313456365 57.16971269997474 36.513424935656204 C 60.51572191031951 35.48051355785604 63.18643633236895 34.025823824260115 65.1818428780243 32.14936812508929 C 71.24648453282154 34.21519088068962 79.30216380127118 36.44025167739422 89.34890498984231 38.824555440508284 C 86.54313665840047 43.20582126739951 81.45007411975462 46.70050814972001 74.06968403041515 49.30860931517516 C 66.68929394107568 51.908102894152414 57.07386419031275 53.20785522460938 45.22341472189584 53.20785522460938 C 29.826544219787785 53.20785522460938 18.442263535540263 50.74608149012059 11.070587003737593 45.82253740729033 C 3.6901969143981237 40.90760091093797 0 34.438994747493766 0 26.416716762136698 C 0 18.575198092815448 3.6684289132474346 12.214177217566148 11.00525121490291 7.333671067125371 C 18.333359959021585 2.444557330206698 29.739408644419797 0 45.22341472189584 0 C 54.451080878765076 0 62.45885458966763 1.0630395465885654 69.24672214326198 3.189115407534167 C 76.04330325439312 5.323798854957665 81.24965512911608 8.284817684385407 84.86578493472302 12.07215942863864 C 88.48191474032997 15.868108759369768 90.29434124351262 20.21063552180527 90.30305480957031 25.099749258723943 C 90.30305480957031 26.7265846422042 90.2115535937004 27.948868232612735 90.02856871014059 28.766589717591813 L 73.19395311230436 28.766589717591813 Z M 35.982688512227554 15.971395487462484 C 33.08978460541772 17.167851162258465 31.055149444237774 18.798991493346072 29.878818086095023 20.864814248946402 L 61.9142556855107 20.864814248946402 C 60.83377353817809 18.859244752607136 59.06927244988579 17.24532067188583 56.620760444884795 16.02304223765616 C 54.1809619974206 14.800763803426491 51.01357526320574 14.18962693352741 47.11861130479983 14.18962693352741 C 42.5875570229648 14.18962693352741 38.87559241903739 14.7835473991444 35.982688512227554 15.971395487462484 Z",
        },
      ],
    },
    {
      id: "608:87080",
      matrix: [1, 0, 0, 1, 286.135986328125, 64.3375244140625],
      width: 71.5993881225586,
      height: 90.05696105957031,
      paths: [
        {
          windingRule: "NONZERO",
          data: "M 0 90.05696105957031 L 0 86.67417273949998 L 10.939895361887501 84.76329220038434 C 13.980929713351417 84.06607699028282 15.919694218410854 83.01164077817391 16.756196511789987 81.59999518469976 C 17.59269880516912 80.18834959122562 18.010938811393792 77.64910707017714 18.010938811393828 73.98227177728067 L 18.010938811393828 33.40176548931654 C 18.010938811393828 30.58708188900379 17.366140546710124 28.54277821606852 16.076532798972504 27.268854162679137 C 14.786925051234887 26.003537695925313 11.937597688869653 24.949111257469067 7.5285335727000895 24.105566997605116 L 1.5945841278972124 22.840246221209178 L 2.05205430732171 19.664049831002878 C 7.977278976313482 17.830632184554645 13.070361402671212 15.54101244642166 17.33129504234561 12.795189539193405 C 21.583515124579115 10.04936663196515 25.308568409473985 5.784303760065594 28.506447106495354 0 L 32.610535777369506 0 C 32.9067970225049 3.8045569868970284 33.133335366409135 7.8931643327675785 33.290179546417725 12.265822653274808 C 33.438310168985424 16.638480973782038 33.512373079810715 21.29088278162921 33.512373079810715 26.223034541279503 C 35.03724703426312 23.683794021136297 36.74947306882212 21.252151412253404 38.64903046066498 18.92810086583081 C 40.54858785250784 16.604050319408216 42.86638602962889 14.241263324388743 45.602445559040184 11.839744344330308 C 50.76959010743155 7.191643251485117 55.405226037590786 4.867590550241464 59.509315643329124 4.867590550241464 C 63.30843042701484 4.867590550241464 66.27539626820653 5.8531613748342854 68.41021986676418 7.82430056136729 C 70.52761635044004 9.804047334535856 71.59067455659681 12.34328970166854 71.5993881225586 15.442023968786387 C 71.5993881225586 18.256707569099135 70.72366204421827 20.47316512956669 68.97223528468128 22.091392956210104 C 67.22080852514428 23.71822836948908 65.05548591743653 24.531645306549617 62.476270421961296 24.531645306549617 C 59.888341369045165 24.531645306549617 57.226366086786534 23.825823356349385 54.49030655737524 22.41417776287523 C 51.75424702796395 21.002532169401075 49.4015721843389 20.296705293895567 47.432306332968906 20.296705293895567 C 45.9074323785165 20.296705293895567 44.34770170132938 21.002532169401075 42.75311913153914 22.41417776287523 C 41.158536561748896 23.825823356349385 39.67723834084652 25.517216131142437 38.309208576140875 27.488355317675442 C 36.94117881143523 29.459494504208447 35.799688062567455 31.53822113572805 34.88476367431494 33.724550295981665 C 33.969839286062424 35.91087945623528 33.512373079810715 37.70557035078141 33.512373079810715 39.10860835762 L 33.512373079810715 74.40835008622517 C 33.512373079810715 78.07518537912163 34.16154089969205 80.5068329902677 35.45986220487056 81.70328868697914 C 36.74946995260818 82.89974438369057 39.52038464664722 83.78202678522509 43.77260472888073 84.3501280418774 L 60.18895941237734 86.67417273949998 L 60.18895941237734 90.05696105957031 C 56.24171415219646 89.77291043124416 51.79779954572007 89.5620271175229 46.85720780241329 89.42430559667761 C 41.916616059106516 89.27797647957702 36.63183225283521 89.2048044416813 31.00286853683377 89.2048044416813 L 27.813700281039345 89.2048044416813 C 22.489711698711922 89.2048044416813 17.514267906991343 89.27797647957702 12.88736454317808 89.42430559667761 C 8.243034064483034 89.5620271175229 3.947245260180884 89.77291043124416 0 90.05696105957031 Z",
        },
      ],
    },
    {
      id: "608:87113",
      matrix: [1, 0, 0, 1, 353, 19],
      width: 49,
      height: 118,
      paths: [
        {
          windingRule: "NONZERO",
          data: "M 49 0 L 17.510224265170947 118 L 0 118 L 31.489775734829053 0 L 49 0 Z",
        },
      ],
    },
    {
      id: "608:87114",
      matrix: [1, 0, 0, 1, 384, 78],
      width: 49,
      height: 118,
      paths: [
        {
          windingRule: "NONZERO",
          data: "M 49 0 L 17.510224265170947 118 L 0 118 L 31.489775734829053 0 L 49 0 Z",
        },
      ],
    },
    {
      id: "608:87099",
      matrix: [1, 0, 0, 1, 421.645263671875, 3.46026611328125],
      width: 105.77835845947266,
      height: 176.6665802001953,
      paths: [
        {
          windingRule: "NONZERO",
          data: "M 60.21510382282465 64.72480987810707 L 54.67328894153121 119.40455829376427 C 53.4446762119618 131.79949518347428 51.540768566702454 141.2420194334931 48.96155315137103 147.73214581973644 C 46.3823377360396 154.22227220597978 42.21725678547168 160.0582281739866 36.4663034439968 165.24000017916757 C 28.031572001148856 172.85772162973342 18.56426938743466 176.6665802001953 8.064422402293333 176.6665802001953 C 5.97316665592162 176.6665802001953 3.2850141693552337 176.10708261339508 0 174.98809528949977 L 9.096991080188502 166.78935343796041 C 12.98324131752591 168.04606229995426 16.4991345246154 168.67872205494749 19.644731779248453 168.68732964987618 C 33.1071906952072 168.68732964987618 40.88842513825288 158.60784892331733 42.988394441794725 138.44886161234732 L 44.77902576593696 121.67695620747433 L 50.464635219170454 64.72480987810707 L 38.12622330843097 64.72480987810707 L 45.92922279130819 56.87468112908023 L 51.327282988198874 56.87468112908023 L 51.719377479785756 52.962530904818124 C 53.36624134304844 36.2810122384413 58.232785459309284 23.283543061605485 66.31897399210901 13.970125836963291 C 74.39644896773859 4.656708612321097 84.83091965601449 0 97.62243404662996 0 C 100.04480527708824 0 102.76346487401304 0.2237974416916942 105.77835845947266 0.6713923635540293 L 96.19777087714792 9.941771655639116 C 92.7733397930705 8.633417274576743 89.41864084957945 7.979240084045557 86.13362668022421 7.979240084045557 C 78.28270419101817 7.979240084045557 72.69292953207247 10.664810153924824 69.36434757686655 16.03594906235706 C 66.0270520644905 21.415695557300715 63.60905350530793 31.710379491234413 62.11032026974825 46.919999017168706 L 61.07775159185308 56.87468112908023 L 88.79994899808956 56.87468112908023 L 80.64406447278415 64.72480987810707 L 60.21510382282465 64.72480987810707 Z",
        },
      ],
    },
    {
      id: "608:87096",
      matrix: [1, 0, 0, 1, 487.89892578125, 99.3134765625],
      width: 124.1683120727539,
      height: 74.39642333984375,
      paths: [
        {
          windingRule: "NONZERO",
          data: "M 122.3123449030038 54.38376602124653 C 122.3123449030038 61.14933503859593 123.37102078706315 71.03946297542149 124.1683120727539 72.7437667631798 L 87.78046624762202 72.7437667631798 C 86.7086976685532 71.33642501187235 85.9114319212096 67.5921151047579 85.8460801770396 65.79743166046326 C 80.86627742027933 69.78705162154489 71.50787371566969 74.39642333984375 47.170883452502615 74.39642333984375 C 13.998339703025778 74.39642333984375 0 63.124772716742285 0 52.09844415303919 C 0 35.90755886195616 25.173484299414007 28.431870436284427 65.50858099785094 28.431870436284427 L 85.15335329466156 28.431870436284427 L 85.15335329466156 24.08072784724716 C 85.15335329466156 19.032373535413917 81.62433074219626 14.061485037959239 63.9662894314302 14.061485037959239 C 47.87668970807549 14.061485037959239 44.36077130270595 17.5992079476856 42.60934454142116 22.737941916055153 L 6.378336517953951 22.737941916055153 C 8.443451659045287 10.110601062382583 23.56585195887019 -0.11522188369274057 65.40403575925401 0.000980647290781372 C 102.24934927129576 0.1300945673992269 122.3123449030038 7.567057760702891 122.3123449030038 24.493891991413147 L 122.3123449030038 54.38376602124653 Z M 85.17947963242615 40.38781216772961 L 69.6649821796577 40.38781216772961 C 46.700380019393236 40.38781216772961 38.191560319352796 44.00300273882395 38.191560319352796 50.85895172054123 C 38.191560319352796 56.01059706841597 44.308475155992156 60.33591843760071 57.99313053028952 60.33591843760071 C 82.19941680846999 60.33591843760071 85.17947963242615 51.646549256504905 85.17947963242615 42.24705574178165 L 85.17947963242615 40.38781216772961 Z",
        },
      ],
    },
    {
      id: "608:87097",
      matrix: [1, 0, 0, 1, 617.974853515625, 65.370361328125],
      width: 43.197486877441406,
      height: 94.71797180175781,
      paths: [
        {
          windingRule: "NONZERO",
          data: "M 43.197486877441406 36.164806558247264 L 25.01666677728134 36.164806558247264 L 25.01666677728134 25.629115886237113 C 25.01666677728134 21.95367310969519 24.80748693984492 19.46176822924199 24.389235787124388 18.153413865971945 C 23.970984634403855 16.8450595027019 23.208547646183703 16.190886630708874 22.101924744558584 16.190886630708874 C 20.995301842933465 16.190886630708874 20.24597352049523 16.767595688710383 19.85386304047431 17.921013342966038 C 19.461752560453387 19.074430997221693 19.27005093553863 21.64379969166641 19.278764501626064 25.629115886237113 L 19.278764501626064 68.75315696782468 C 19.278764501626064 72.01543528960542 19.56627707763042 74.45999259608975 20.141372422359325 76.08682796378294 C 20.71646776708823 77.72227091787049 21.561686824215176 78.53999439581949 22.677023283406832 78.53999439581949 C 23.975344607306468 78.53999439581949 24.855440292487636 77.68784811416653 25.31725927199353 75.98354431500825 C 25.779078251499428 74.28784810224434 26.00994627612993 71.07291012039053 26.00994627612993 66.3387329860152 L 26.00994627612993 55.45442921623334 L 43.197486877441406 55.45442921623334 C 43.16263261309167 62.76227683734536 42.97967006339732 68.24100557735986 42.64855456424751 71.89062559471868 C 42.3174390650977 75.54024561207751 41.25001127983063 79.28024374741932 39.44630314963974 83.11062338689142 C 37.651308577015385 86.94961061275788 35.30735302202841 89.84608036519874 32.41444910534547 91.80000432370944 C 29.512831631095995 93.74532069582578 25.931594372845936 94.71797180175781 21.670660671731063 94.71797180175781 C 16.233395764269474 94.71797180175781 11.920148620751256 93.37519324954172 8.730983435184656 90.6896238318467 C 5.550531807184594 88.00405441415168 3.3024270993472165 84.23822674733219 1.9866786603145057 79.39215098983009 C 0.6622166637152576 74.54607523232798 0 67.66860292912388 0 58.75974239167021 L 0 32.794932483042224 C 0 25.030882167365625 0.5402283379853836 19.17771972521731 1.6207104890055413 15.235441462618445 C 2.701192640025699 11.284555613625209 5.010271605911133 7.759747445974131 8.54797940576062 4.661013265686356 C 12.07697364804357 1.553671499004214 16.372742570519232 0 21.435324190998323 0 C 26.463051581211264 0 30.75890027876514 1.54075673326538 34.322748751314236 4.6222757407644215 C 37.88659722386333 7.695187161869097 40.25669033533593 11.577212627538966 41.43302169749335 16.268351829942464 C 42.60935305965077 20.950883445951597 43.197486877441406 27.58303491944267 43.197486877441406 36.164806558247264 Z",
        },
      ],
    },
    {
      id: "608:87098",
      matrix: [1, 0, 0, 1, 664.962890625, 113.52987670898438],
      width: 69.56035614013672,
      height: 82.27139282226562,
      paths: [
        {
          windingRule: "NONZERO",
          data: "M 0 41.290636664030885 C 0 15.971395726306064 17.396575745898772 0 37.68175713315073 0 C 57.96693852040269 0 69.25976365389195 13.556960603023391 69.25976365389195 31.34885874180812 C 69.25976365389195 34.96404850273506 68.9460656963538 37.97240294614806 68.18798550827138 40.38683329804126 L 13.266355808132882 40.38683329804126 C 13.58004416383695 64.33746488699802 25.474051484699554 74.74404879199922 42.25637908941916 74.74404879199922 C 53.09169790169269 74.74404879199922 60.86858053100594 70.97391662335316 67.1162073626508 63.74353710149928 L 69.56035614013672 65.84810033827002 C 62.84219721315334 76.0997458373626 52.63422648207269 82.27139282226562 38.89728996566437 82.27139282226562 C 16.324797600278192 82.27139282226567 0 68.55949812297574 0 41.290636664030885 Z M 50.19009016944239 35.712915617637144 C 55.52279223588789 35.712915617637144 57.052023103845045 33.00151783293141 57.052023103845045 26.971897566195484 C 57.052023103845045 14.163796382284701 49.732631214678015 4.828857933302189 37.368081534447334 4.828857933302189 C 25.003531854216654 4.828857933302189 14.4949621707474 16.126333516551508 13.42319360748458 35.712915617637144 L 50.19009016944239 35.712915617637144 Z",
        },
      ],
    },
  ];

  // The original shader uses a uniform grid. Measure its pitch and origin
  // from the rendered reference and use that grid for every source outline.
  const dotPitch = 6.53;
  const dotRadius = 3.02;
  const gridX = 3.08,
    gridY = 3.15;
  function dotSprite(bounds, paintMask) {
    const { left, top, right, bottom } = bounds;
    const mask = document.createElement("canvas");
    mask.width = right - left;
    mask.height = bottom - top;
    const maskContext = mask.getContext("2d", { willReadFrequently: true });
    maskContext.translate(-left, -top);
    paintMask(maskContext);
    const { data } = maskContext.getImageData(0, 0, mask.width, mask.height);
    const sprite = document.createElement("canvas");
    sprite.width = mask.width;
    sprite.height = mask.height;
    const context = sprite.getContext("2d");
    context.translate(-left, -top);
    const alpha = (x, y) => {
      const col = Math.floor(x - left),
        row = Math.floor(y - top);
      if (col < 0 || col >= mask.width || row < 0 || row >= mask.height)
        return 0;
      return data[(row * mask.width + col) * 4 + 3] / 255;
    };
    for (
      let y = gridY + Math.ceil((top - gridY) / dotPitch) * dotPitch;
      y < bottom;
      y += dotPitch
    ) {
      for (
        let x = gridX + Math.ceil((left - gridX) / dotPitch) * dotPitch;
        x < right;
        x += dotPitch
      ) {
        const coverage =
          (2 * alpha(x, y) +
            alpha(x - 1.4, y) +
            alpha(x + 1.4, y) +
            alpha(x, y - 1.4) +
            alpha(x, y + 1.4)) /
          6;
        if (coverage < 0.24) continue;
        const intensity = Math.min(1, (coverage - 0.14) * 1.55);
        const radius = dotRadius * (0.82 + 0.18 * intensity);
        const green = 232 + Math.round(5 * Math.sin(x * 3.17 + y * 7.23));
        const opacity = 0.56 + 0.42 * intensity;
        context.fillStyle = `rgba(170,${green},64,${opacity})`;
        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();
      }
    }
    return { canvas: sprite, left, top };
  }
  const glyphs = glyphSources.map(({ id, matrix, width, height, paths }) => {
    const x = matrix[4],
      y = matrix[5];
    const outline = dotSprite(
      {
        left: Math.floor(x - 5),
        top: Math.floor(y - 5),
        right: Math.ceil(x + width + 5),
        bottom: Math.ceil(y + height + 5),
      },
      (context) => {
        context.transform(...matrix);
        for (const path of paths)
          context.fill(
            new Path2D(path.data),
            path.windingRule === "EVENODD" ? "evenodd" : "nonzero",
          );
      },
    );
    return {
      id,
      ...outline,
      x: imageX + (outline.left + outline.canvas.width / 2) * designScale,
      y: imageY + (outline.top + outline.canvas.height / 2) * designScale,
    };
  });
  const infoFrame = root.querySelector(".ifs-info-frame");
  const infoPage = root.querySelector(".ifs-info-page");
  const header = root.querySelector(".ifs-info-header");
  const details = root.querySelector(".ifs-details");
  const cue = root.querySelector(".ifs-scroll-cue");
  const menu = header.querySelector("button");
  const manifestoParagraphs = [
    ...manifesto.querySelectorAll(".ifs-manifesto-paragraph"),
  ].map((element) => {
    const text = element.textContent;
    const spoken = document.createElement("span");
    spoken.className = "ifs-sr-only";
    spoken.textContent = text;
    const visual = document.createElement("span");
    visual.setAttribute("aria-hidden", "true");
    const glyphs = [];
    for (const token of text.match(/[A-Za-z0-9/]+|[^A-Za-z0-9/]/gu)) {
      const latin = /^[A-Za-z0-9/]+$/u.test(token) && token.length > 1;
      const target = latin ? document.createElement("span") : visual;
      if (latin) {
        target.className = "ifs-manifesto-latin";
        visual.append(target);
      }
      for (const character of token) {
        const glyph = document.createElement("span");
        glyph.className = "ifs-manifesto-glyph";
        glyph.textContent = character;
        glyphs.push(glyph);
        target.append(glyph);
      }
    }
    element.replaceChildren(spoken, visual);
    return { element, glyphs, count: 0 };
  });
  let scrollPosition = 0;
  let manifestoLayout = null;
  const fillLengths = manifestoParagraphs.map(
    ({ glyphs }) => glyphs.length * 10,
  );
  function fillParagraph(paragraph, progress) {
    const length = paragraph.glyphs.length;
    const filled = Math.floor(clamp(progress) * length);
    for (let index = paragraph.count; index < filled; index++)
      paragraph.glyphs[index].classList.add("is-filled");
    for (let index = filled; index < paragraph.count; index++)
      paragraph.glyphs[index].classList.remove("is-filled");
    paragraph.count = filled;
  }
  function move(element, top, visible, opacity) {
    element.style.opacity = String(opacity);
    element.style.visibility = visible ? "visible" : "hidden";
    element.style.transform = `translateY(${top}px)`;
  }
  function layoutManifesto(height) {
    if (!scene.contains(manifesto)) scene.append(manifesto);
    manifesto.classList.add("is-scrubbed");
    const heights = manifestoParagraphs.map(
      ({ element }) => element.offsetHeight,
    );
    const fit = Math.max(...heights) + 48 <= height;
    const scrubbed = !reduced && fit;
    root.classList.toggle("has-scrubbed-manifesto", scrubbed);
    manifesto.classList.toggle("has-scroll-fill", !reduced);
    if (!scrubbed) {
      manifesto.classList.remove("is-scrubbed");
      track.after(manifesto);
      for (const { element } of manifestoParagraphs) {
        element.style.removeProperty("visibility");
        element.style.removeProperty("transform");
        element.style.removeProperty("opacity");
        element.style.removeProperty("filter");
      }
      manifestoLayout = null;
      return height + (reduced ? 0 : scrubDistance);
    }

    const centers = heights.map(
      (paragraphHeight) => (height - paragraphHeight) / 2,
    );
    const entry = Math.min(620, Math.max(400, height * 0.76));
    const rise = Math.min(440, Math.max(320, height * 0.53));
    const logoEnd = 176; // Two short wheel steps after the wordmark settles.
    const firstSettled = logoEnd + entry * 0.72;
    const secondStart = firstSettled + fillLengths[0];
    const secondFill = secondStart + rise * 0.2;
    const thirdStart =
      Math.max(secondStart + rise, secondFill + fillLengths[1]) + 64;
    const thirdFill = thirdStart + rise * 0.2;
    const lastExit =
      Math.max(thirdStart + rise, thirdFill + fillLengths[2]) + 120;
    // Use the same upward curve up to the exact point the last passage vanishes.
    const lastTravel = centers[2] > 120 ? centers[2] - 120 : height;
    const endProgress =
      0.5 - Math.sin(Math.asin(1 - (2 * lastTravel) / height) / 3);
    const headerStart = lastExit + rise * endProgress;
    const detailsStart = headerStart + Math.min(270, rise * 0.62);
    // Keep the fully revealed page pinned briefly in both scroll directions.
    const infoHold = Math.min(360, Math.max(220, height * 0.36));
    const complete = detailsStart + rise + infoHold;
    manifestoLayout = {
      height,
      centers,
      logoEnd,
      firstSettled,
      rise,
      secondStart,
      secondFill,
      thirdStart,
      thirdFill,
      lastExit,
      headerStart,
      detailsStart,
      infoHold,
      complete,
    };
    root.style.setProperty("--scene-height", height + "px");
    root.style.setProperty("--entrance", complete - headerStart + "px");
    return height + manifestoStart + complete;
  }
  function presentInfo(headerProgress, detailsProgress) {
    infoPage.style.visibility = headerProgress > 0 ? "visible" : "hidden";
    infoPage.style.opacity = String(smooth(headerProgress * 1.45));
    header.style.transform =
      headerProgress === 1
        ? ""
        : `translateY(${-100 * (1 - headerProgress) ** 3}%)`;
    details.style.visibility = detailsProgress > 0 ? "visible" : "hidden";
    details.style.opacity = String(smooth(detailsProgress * 1.25));
    details.style.transform =
      detailsProgress === 1
        ? "none"
        : `translateY(${(1 - detailsProgress) ** 3 * 105}px)`;
    infoPage.inert = headerProgress < 1;
    details.inert = detailsProgress < 0.5;
  }
  function entryOpacity(progress) {
    // Finish fading as the upward movement eases into the center.
    return smooth(progress / 0.7);
  }
  function syncParagraphFocus(element, alpha) {
    element.style.filter =
      alpha > 0 && alpha < 1
        ? `blur(${(3 * (1 - alpha)).toFixed(2)}px)`
        : "none";
  }
  function exitOpacity(top, centeredTop, progress) {
    if (progress === 0) return 1;
    const fadeEnd = 120;
    if (centeredTop <= fadeEnd) return 1 - progress;
    return clamp((top - fadeEnd) / (centeredTop - fadeEnd));
  }
  function drawManifesto() {
    if (!manifestoLayout) {
      presentInfo(1, 1);
      stage.style.visibility = "visible";
      stage.style.transform = "none";
      manifesto.style.removeProperty("pointer-events");
      const height = window.innerHeight;
      const { top, bottom } = manifesto.getBoundingClientRect();
      const reading =
        smooth((height - top) / (height * 0.45)) *
        smooth(bottom / (height * 0.4));
      root.style.setProperty("--ifs-reading", String(reading));
      if (!reduced) {
        for (const paragraph of manifestoParagraphs) {
          const { top, height: paragraphHeight } =
            paragraph.element.getBoundingClientRect();
          const alpha =
            entryOpacity((height - top) / (height * 0.5)) *
            smooth((top + paragraphHeight) / (height * 0.25));
          paragraph.element.style.opacity = String(alpha);
          syncParagraphFocus(paragraph.element, alpha);
          fillParagraph(
            paragraph,
            (height * 0.88 - top) / (height * 0.5 + paragraphHeight),
          );
        }
      }
      root.dataset.manifesto = reduced ? "static" : "flow";
      return;
    }
    const {
      height,
      centers,
      logoEnd,
      firstSettled,
      rise,
      secondStart,
      secondFill,
      thirdStart,
      thirdFill,
      lastExit,
      headerStart,
      detailsStart,
      complete,
    } = manifestoLayout;
    const distance = scrollPosition - manifestoStart;
    if (distance >= complete && root.dataset.manifesto === "complete") return;
    const heroExit = smooth(distance / logoEnd);
    const firstProgress = clamp(
      (distance - logoEnd) / (firstSettled - logoEnd),
    );
    const opening = 1 - (1 - firstProgress) ** 3;
    const lastOut = smooth((distance - lastExit) / rise);
    const headerProgress = clamp(
      (distance - headerStart) / (detailsStart - headerStart),
    );
    const detailsProgress = clamp((distance - detailsStart) / rise);
    presentInfo(headerProgress, detailsProgress);
    const reading = heroExit * (1 - headerProgress);
    root.style.setProperty("--ifs-reading", String(reading));
    manifesto.style.pointerEvents = distance > 0 ? "auto" : "none";
    const secondProgress = clamp((distance - secondStart) / rise);
    const thirdProgress = clamp((distance - thirdStart) / rise);
    const secondOut = smooth(secondProgress),
      thirdOut = smooth(thirdProgress);
    const secondIn = 1 - (1 - secondProgress) ** 3;
    const thirdIn = 1 - (1 - thirdProgress) ** 3;

    stage.style.visibility = heroExit === 1 ? "hidden" : "visible";
    const [firstCenter, secondCenter, thirdCenter] = centers;
    const positions = [
      lerp(height + 24, firstCenter, opening) - secondOut * height,
      lerp(height + 24, secondCenter, secondIn) - thirdOut * height,
      lerp(height + 24, thirdCenter, thirdIn) - lastOut * height,
    ];
    const shown = [
      distance > logoEnd && secondOut < 1,
      distance > secondStart && thirdOut < 1,
      distance > thirdStart && distance < headerStart,
    ];
    const filling = [
      (distance - firstSettled) / fillLengths[0],
      (distance - secondFill) / fillLengths[1],
      (distance - thirdFill) / fillLengths[2],
    ];
    const entering = [firstProgress, secondProgress, thirdProgress].map(
      entryOpacity,
    );
    const opacity = [
      entering[0] * exitOpacity(positions[0], firstCenter, secondOut),
      entering[1] * exitOpacity(positions[1], secondCenter, thirdOut),
      entering[2] * exitOpacity(positions[2], thirdCenter, lastOut),
    ];
    manifestoParagraphs.forEach((paragraph, index) => {
      syncParagraphFocus(paragraph.element, opacity[index]);
      move(
        paragraph.element,
        positions[index],
        shown[index] && opacity[index] > 0,
        opacity[index],
      );
      fillParagraph(paragraph, filling[index]);
    });
    root.dataset.manifesto =
      distance >= complete
        ? "complete"
        : distance > detailsStart
          ? "details"
          : distance > headerStart
            ? "header"
            : distance > lastExit
              ? "exit"
              : distance > thirdStart
                ? "three"
                : distance > secondStart
                  ? "two"
                  : distance > logoEnd
                    ? "one"
                    : distance > 0
                      ? "logo-exit"
                      : "before";
  }
  const layouts = [
    [105, 236, -3],
    [151, 249, -3],
    [248, 226, 0],
    [311, 247, 0],
    [389, 237, 2],
    [453, 204, 0],
    [498, 204, 0],
    [574, 221, 3],
    [660, 245, 0],
    [744, 238, -2],
    [816, 249, 0],
  ];
  const starts = [
    [164, 194],
    [230, 300],
    [294, 125],
    [365, 208],
    [444, 385],
    [451, 91],
    [563, 353],
    [594, 164],
    [679, 278],
    [778, 140],
    [826, 355],
  ];
  // Start points are fractions of the visible portrait viewport.
  const portraitStarts = [
    [0.15, 0.24],
    [0.32, 0.59],
    [0.4, 0.09],
    [0.52, 0.36],
    [0.19, 0.78],
    [0.74, 0.18],
    [0.35, 0.89],
    [0.76, 0.51],
    [0.87, 0.32],
    [0.55, 0.68],
    [0.85, 0.8],
  ];
  const bearings = [194, 142, 237, 103, 270, 68, 306, 116, 25, 331, 54];
  let viewWidth = 1024,
    viewHeight = 600,
    portrait = false;
  const makeDrift = () => ({ x: 0, y: 0, vx: 0, vy: 0 });
  const letters = layouts.map(([endX, endY, endRotation], i) => {
    const [startX, startY] = starts[i];
    return {
      endX,
      endY,
      endRotation,
      startX,
      startY,
      startRotation:
        i === 5 || i === 6 ? 0 : (i % 2 ? 1 : -1) * (5 + (i % 4) * 3),
      glyph: glyphs[i],
      drift: makeDrift(),
    };
  });
  const glyphOrder = ["i", "n", "t", "e", "r", "/", "/", "f", "a", "c", "e"];
  const primarySymbols = [
    "{",
    "/",
    "i",
    "+",
    "f",
    "<",
    "r",
    "}",
    "0",
    "c",
    "x",
    ">",
    "n",
    ":",
    "1",
    "t",
    "a",
    "e",
  ];
  const metrics = document.createElement("canvas").getContext("2d");
  const symbolFont = {
    "{": "italic 122px Georgia",
    "}": "italic 122px Georgia",
    "<": "bold 106px Arial",
    ">": "bold 106px Arial",
    "+": "bold 112px Arial",
    0: "italic 108px Georgia",
    1: "bold 116px Arial",
    x: "italic 116px Georgia",
    ":": "bold 116px Georgia",
  };
  const glitchGlyphs = primarySymbols.map((symbol) => {
    const original = glyphOrder.indexOf(symbol);
    if (original >= 0) return glyphs[original].canvas;
    const font = symbolFont[symbol];
    metrics.font = font;
    const m = metrics.measureText(symbol);
    const width = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    const height = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    const bounds = {
      left: Math.floor(-width / 2 - 5),
      top: Math.floor(-height / 2 - 5),
      right: Math.ceil(width / 2 + 5),
      bottom: Math.ceil(height / 2 + 5),
    };
    return dotSprite(bounds, (context) => {
      context.font = font;
      context.fillText(
        symbol,
        m.actualBoundingBoxLeft - width / 2,
        m.actualBoundingBoxAscent - height / 2,
      );
    }).canvas;
  });
  function drawGlyph(canvas) {
    const width = canvas.width * designScale,
      height = canvas.height * designScale;
    glyphContext.drawImage(canvas, -width / 2, -height / 2, width, height);
  }
  const symbols = [
    "/",
    "0",
    "x",
    "{",
    "}",
    "i",
    "f",
    "n",
    "+",
    "<",
    ">",
    ":",
    ";",
    "1",
    "r",
    "e",
    "a",
    "c",
    "//",
  ];
  const bits = Array.from({ length: 82 }, (_, i) => {
    const el = document.createElement("span");
    el.textContent = symbols[i % symbols.length];
    el.style.fontSize = 13 + ((i * 7) % 18) + "px";
    noise.append(el);
    const depth = [0, 0.45, 1, 0.2, 0.75][i % 5];
    el.style.filter = `blur(${depth * 2.3}px)`;
    return {
      el,
      drift: makeDrift(),
      x: 34 + ((i * 173 + Math.floor(i / 7) * 37) % 954),
      y: 38 + ((i * 113 + Math.floor(i / 9) * 51) % 514),
    };
  });
  let target = 0,
    p = 0,
    raf = 0,
    lastPhase = "",
    motionUntil = performance.now() + 6000;
  let previousPointer = null,
    lastDraw = performance.now(),
    hasMomentum = false;
  const pointerSweeps = [];
  const drag = 0.82;
  function advanceDrift(
    drift,
    x,
    y,
    visibility,
    sweeps,
    dt,
    gain,
    speedLimit,
    travelLimit,
  ) {
    if (visibility <= 0.001) {
      drift.vx = 0;
      drift.vy = 0;
      return false;
    }
    for (const { from, to, dx, dy, length } of sweeps) {
      const projection = clamp(
        ((x + drift.x * visibility - from.x) * dx +
          (y + drift.y * visibility - from.y) * dy) /
          (length * length),
      );
      const nearestX = lerp(from.x, to.x, projection);
      const nearestY = lerp(from.y, to.y, projection);
      const distance = Math.hypot(
        x + drift.x * visibility - nearestX,
        y + drift.y * visibility - nearestY,
      );
      const impulse = smooth(1 - distance / 125) * gain * visibility;
      drift.vx += dx * impulse;
      drift.vy += dy * impulse;
    }
    const speed = Math.hypot(drift.vx, drift.vy);
    if (speed < 0.15) {
      drift.vx = 0;
      drift.vy = 0;
      return false;
    }
    if (speed > speedLimit) {
      drift.vx *= speedLimit / speed;
      drift.vy *= speedLimit / speed;
    }
    const remaining = Math.exp(-drag * dt);
    const travel = (1 - remaining) / drag;
    drift.x += drift.vx * travel;
    drift.y += drift.vy * travel;
    drift.vx *= remaining;
    drift.vy *= remaining;
    const offset = Math.hypot(drift.x, drift.y);
    if (offset > travelLimit) {
      drift.x *= travelLimit / offset;
      drift.y *= travelLimit / offset;
      // Remove outward velocity at the limit without bouncing off it.
      const nx = drift.x / travelLimit,
        ny = drift.y / travelLimit;
      const outward = Math.max(0, drift.vx * nx + drift.vy * ny);
      drift.vx -= outward * nx;
      drift.vy -= outward * ny;
    }
    return Math.hypot(drift.vx, drift.vy) >= 0.15;
  }
  listen(
    stage,
    "pointermove",
    (event) => {
      if (reduced || event.pointerType !== "mouse" || p >= 0.35) return;
      const rect = world.getBoundingClientRect();
      const scale = rect.width / 1024;
      if (!scale) return;
      const to = {
        x: (event.clientX - rect.left) / scale,
        y: (event.clientY - rect.top) / scale,
      };
      const from = previousPointer;
      previousPointer = to;
      if (!from) return;
      const dx = to.x - from.x,
        dy = to.y - from.y;
      const length = Math.hypot(dx, dy);
      if (length < 0.4) return;
      pointerSweeps.push({ from, to, dx, dy, length });
      if (!raf) {
        lastDraw = performance.now();
        raf = requestAnimationFrame(tick);
      }
    },
    { passive: true },
  );
  const leaveStage = () => {
    previousPointer = null;
  };
  listen(stage, "pointerleave", leaveStage);
  listen(window, "blur", leaveStage);

  function draw() {
    const now = performance.now();
    const clock = reduced ? 0 : now * 0.00044;
    const dt = Math.min(0.05, Math.max(0, (now - lastDraw) / 1000));
    lastDraw = now;
    const sweeps = pointerSweeps.splice(0);
    if (p >= 0.35) previousPointer = null;
    hasMomentum = false;
    const assembled = reduced ? 1 : smooth((p - 0.09) / 0.43);
    if (
      manifestoLayout &&
      scrollPosition >= manifestoStart + manifestoLayout.logoEnd
    )
      return;
    const exit = manifestoLayout
      ? clamp((scrollPosition - manifestoStart) / manifestoLayout.logoEnd)
      : 0;
    const sx = glyphCanvas.width / viewWidth,
      sy = glyphCanvas.height / viewHeight;
    glyphContext.resetTransform();
    glyphContext.clearRect(0, 0, glyphCanvas.width, glyphCanvas.height);
    glyphContext.setTransform(
      sx,
      0,
      0,
      sy,
      glyphCanvas.width / 2 - 512 * sx,
      glyphCanvas.height / 2 - 300 * sy,
    );
    const glow = reduced
      ? 1
      : smooth((p - 0.45) / 0.07) * (1 - smooth(exit * 4));
    glyphCanvas.style.filter =
      glow > 0
        ? `drop-shadow(0 0 4px rgba(159,235,63,${glow * 0.24})) drop-shadow(0 0 12px rgba(128,226,54,${glow * 0.14}))`
        : "none";
    const scrollStep = Math.floor(p * 86);
    letters.forEach((letter, i) => {
      const {
        glyph,
        drift,
        startX,
        startY,
        endX,
        endY,
        startRotation,
        endRotation,
      } = letter;
      const t =
        exit > 0 ? 1 : smooth((assembled - i * 0.009) / (1 - i * 0.009));
      const floatX = reduced ? 0 : Math.sin(clock + i * 0.39) * 8 * (1 - t);
      const floatY = reduced
        ? 0
        : Math.cos(clock * 0.81 + i * 0.51) * 15 * (1 - t);
      const arc = Math.sin(t * Math.PI) * (i % 2 ? 14 : -14);
      const flight = clamp(
        (exit - ((i * 7) % 11) * 0.009) / (0.83 + ((i * 3) % 9) * 0.01),
      );
      const scrambled = flight > 0.025 || t < 0.58 + (i % 4) * 0.045;
      const step = (exit ? Math.floor(flight * 13) : scrollStep) + i * 5;
      const jump = scrambled && !reduced && step % 3 === 0;
      const jumpX = jump ? (i % 2 ? 1 : -1) * 6 * (1 - t) : 0;
      const jumpY = jump ? 3 * (1 - t) : 0;
      const originX = portrait
        ? 512 + (portraitStarts[i][0] - 0.5) * viewWidth
        : glyph.x + startX - endX;
      const originY = portrait
        ? 300 + (portraitStarts[i][1] - 0.5) * viewHeight
        : glyph.y + startY - endY;
      // Each glyph follows its own ray past the viewport, retracing it on reverse scroll.
      const angle = (bearings[i] * Math.PI) / 180;
      const dx = Math.cos(angle) * viewWidth,
        dy = Math.sin(angle) * viewHeight;
      const distance = Math.min(
        (viewWidth / 2 + 88 - Math.sign(dx) * (glyph.x - 512)) / Math.abs(dx),
        (viewHeight / 2 + 88 - Math.sign(dy) * (glyph.y - 300)) / Math.abs(dy),
      );
      const travel = distance * flight * (0.4 + 0.6 * flight);
      const sway = Math.sin(flight * Math.PI) * (i % 2 ? 32 : -32);
      const centerX =
        lerp(originX, glyph.x, t) +
        floatX +
        jumpX +
        dx * travel -
        Math.sin(angle) * sway;
      const centerY =
        lerp(originY, glyph.y, t) +
        floatY +
        arc +
        jumpY +
        dy * travel +
        Math.cos(angle) * sway;
      const rotation =
        lerp(startRotation - endRotation, 0, t) +
        flight * (i % 2 ? 0.39 : -0.46);
      const shape = scrambled
        ? glitchGlyphs[step % glitchGlyphs.length]
        : glyph.canvas;
      const drifting = 1 - t;
      hasMomentum =
        advanceDrift(
          drift,
          centerX,
          centerY,
          drifting,
          sweeps,
          dt,
          0.25,
          40,
          56,
        ) || hasMomentum;
      glyphContext.save();
      glyphContext.translate(
        centerX + drift.x * drifting,
        centerY + drift.y * drifting,
      );
      glyphContext.rotate((rotation * Math.PI) / 180);
      glyphContext.globalAlpha = lerp(0.78 + (i % 3) * 0.05, 1, t);
      drawGlyph(shape);
      glyphContext.restore();
    });
    bits.forEach(({ el, x, y, drift }, i) => {
      const fade = exit > 0 ? 0 : 1 - smooth((p - 0.43) / 0.25);
      const floatX = reduced
        ? 0
        : Math.sin(clock * 0.86 + i * 0.37) * 10 * fade;
      const floatY = reduced
        ? 0
        : Math.cos(clock * 0.71 + i * 0.47) * 17 * fade;
      const centerX =
        512 + ((x - 512) * viewWidth) / 1024 + floatX + p * (i % 2 ? 9 : -9);
      const centerY =
        300 + ((y - 300) * viewHeight) / 600 + floatY - p * (18 + (i % 13));
      hasMomentum =
        advanceDrift(drift, centerX, centerY, fade, sweeps, dt, 0.16, 28, 40) ||
        hasMomentum;
      el.style.transform = `translate(${centerX + drift.x * fade}px,${centerY + drift.y * fade}px)`;
      el.style.opacity = String(fade);
      const symbol = symbols[(i + Math.floor(p * 65)) % symbols.length];
      if (el.textContent !== symbol) el.textContent = symbol;
    });
    const label =
      p < 0.13
        ? "亂碼散布"
        : p < 0.52
          ? "字體聚合"
          : scrollPosition <= manifestoStart
            ? "主視覺成形"
            : "策展理念";
    if (label !== lastPhase) lastPhase = label;
    root.dataset.progress = p.toFixed(3);
    root.dataset.phase = label;
  }
  function tick() {
    try {
      p = reduced ? target : lerp(p, target, 0.17);
      if (Math.abs(p - target) < 0.0004) p = target;
      draw();
      const floating =
        !reduced && (p < 0.17 || (p < 0.52 && performance.now() < motionUntil));
      if (!document.hidden && (p !== target || floating || hasMomentum))
        raf = requestAnimationFrame(tick);
      else raf = 0;
    } catch (error) {
      raf = 0;
      throw error;
    }
  }
  function update(v) {
    target = clamp(v);
    motionUntil = performance.now() + 6000;
    if (!raf) raf = requestAnimationFrame(tick);
  }
  let idleTimer;
  function restartIdle(event) {
    clearTimeout(idleTimer);
    if (event?.target === cue && !["wheel", "scroll"].includes(event.type))
      return;
    if (event?.type === "pointermove" && !cue.hidden) {
      // Keep the cue clickable while the pointer moves toward it.
      idleTimer = setTimeout(restartIdle, 280);
      return;
    }
    cue.hidden = true;
    if (document.hidden) return;
    idleTimer = setTimeout(() => {
      const end = manifestoLayout
        ? manifestoStart + manifestoLayout.headerStart
        : infoFrame.offsetTop - window.innerHeight;
      cue.hidden = document.hidden || scrollPosition >= end;
    }, 5000);
  }
  for (const type of [
    "scroll",
    "pointermove",
    "pointerdown",
    "wheel",
    "touchstart",
    "keydown",
    "visibilitychange",
  ]) {
    listen(document, type, restartIdle, { passive: true });
  }
  listen(cue, "click", () => {
    restartIdle();
    window.scrollBy({
      top: Math.min(540, window.innerHeight * 0.65),
      behavior: reduced ? "auto" : "smooth",
    });
  });
  restartIdle();
  function jumpTo(section) {
    let top = 0;
    if (section === "#info" || section === "#works")
      top = manifestoLayout
        ? manifestoStart +
          manifestoLayout.complete -
          manifestoLayout.infoHold / 2
        : infoFrame.offsetTop;
    if (section === "#manifesto")
      top = manifestoLayout
        ? manifestoStart + manifestoLayout.firstSettled + fillLengths[0]
        : manifesto.offsetTop;
    window.scrollTo({ top, behavior: "instant" });
  }
  root.querySelectorAll('a[href^="#"]').forEach((link) =>
    listen(link, "click", (event) => {
      event.preventDefault();
      jumpTo(link.hash);
    }),
  );
  let previousY = 0,
    downStart = 0;
  function trackHeader() {
    const start = manifestoLayout
      ? manifestoStart + manifestoLayout.complete
      : infoFrame.offsetTop;
    const beyond = scrollPosition - start;
    const delta = scrollPosition - previousY;
    previousY = scrollPosition;
    const pinned = beyond >= -1;
    header.classList.toggle("is-pinned", pinned);
    header.classList.toggle("is-over", beyond > 8);
    if (
      !pinned ||
      beyond < 1 ||
      delta < 0 ||
      menu.getAttribute("aria-expanded") === "true"
    ) {
      downStart = Math.max(start, scrollPosition);
      header.classList.remove("is-hidden");
    } else if (scrollPosition - Math.max(start, downStart) >= 120) {
      header.classList.add("is-hidden");
    }
  }
  function syncScroll() {
    scrollPosition = Math.max(0, window.scrollY);
    drawManifesto();
    trackHeader();
    if (
      manifestoLayout &&
      scrollPosition >= manifestoStart + manifestoLayout.logoEnd
    ) {
      p = target = 1;
    } else update(scrollPosition / scrubDistance);
  }
  listen(window, "scroll", syncScroll, { passive: true });
  function size() {
    const w = stage.clientWidth;
    const h = window.innerHeight;
    portrait = w <= 760 && h > w;
    const scale = portrait ? w / 598 : w / 1024;
    viewWidth = w / scale;
    viewHeight = h / scale;
    const density = portrait
      ? Math.max(1 / designScale, scale * Math.min(devicePixelRatio, 3))
      : 1 / designScale;
    glyphCanvas.width = Math.round(viewWidth * density);
    glyphCanvas.height = Math.round(viewHeight * density);
    Object.assign(glyphCanvas.style, {
      width: viewWidth + "px",
      height: viewHeight + "px",
      left: 512 - viewWidth / 2 + "px",
      top: 300 - viewHeight / 2 + "px",
    });
    world.style.left = (w - 1024 * scale) / 2 + "px";
    world.style.top = (h - 600 * scale) / 2 + "px";
    world.style.transform = `scale(${scale})`;
    stage.style.height = h + "px";
    scene.style.height = stage.style.height;
    track.style.height = layoutManifesto(h) + "px";
    root.dataset.manifesto = "";
    scrollPosition = Math.max(0, window.scrollY);
    drawManifesto();
    trackHeader();
    if (raf === 0) draw();
  }
  listen(document, "visibilitychange", () => {
    if (!document.hidden && !raf) raf = requestAnimationFrame(tick);
  });
  if ("ResizeObserver" in window) new ResizeObserver(size).observe(stage);
  listen(window, "resize", size);
  size();
  syncScroll();
  draw();
  if (!raf && !reduced && p < 0.52) raf = requestAnimationFrame(tick);
  document.fonts.ready.then(() => {
    if (disposed) return;
    size();
    if (["#info", "#manifesto", "#works"].includes(location.hash))
      jumpTo(location.hash);
    syncScroll();
  });
  return () => {
    disposed = true;
    cleanups.forEach((fn) => fn());
    frames.forEach((id) => window.cancelAnimationFrame(id));
    timers.forEach((id) => window.clearTimeout(id));
    track.parentNode.insertBefore(stage, track);
    track.parentNode.insertBefore(manifesto, track);
    track.remove();
    noise.replaceChildren();
    root.classList.remove("has-scrubbed-manifesto");
    manifesto.classList.remove("is-scrubbed", "has-scroll-fill");
    manifestoParagraphs.forEach(({ element }, index) => {
      element.textContent = originalParagraphs[index];
    });
  };
}
