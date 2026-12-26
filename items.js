// index.html(쪽지시험)과 live.html(실시간 퀴즈)이 함께 쓰는 문제 목록
// 새 항목은 ITEMS 맨 끝에 추가할 것(순서가 바뀌면 기존 시험 코드의 문제가 달라짐)
const parse=(k,s)=>s.split(',').map(x=>{const[f,n,...alt]=x.split(':');return{k,f,n,alt}});
const ITEMS=[
...parse('e','H:수소,He:헬륨,Li:리튬,Be:베릴륨,B:붕소,C:탄소,N:질소,O:산소,F:플루오린,Ne:네온,Na:나트륨,Mg:마그네슘,Al:알루미늄,Si:규소:실리콘,P:인,S:황,Cl:염소,Ar:아르곤,K:칼륨,Ca:칼슘,Mn:망가니즈,Fe:철,Cu:구리,Zn:아연,Sr:스트론튬,Ag:은,I:아이오딘,Ba:바륨,Au:금,Hg:수은,Pb:납'),
...parse('f','H2:수소 기체,O2:산소 기체,N2:질소 기체,Cl2:염소 기체,O3:오존,H2O:물,H2O2:과산화 수소,CO:일산화 탄소,CO2:이산화 탄소,NH3:암모니아,CH4:메테인,HCl:염화 수소:염산,NaCl:염화 나트륨,MgO:산화 마그네슘,CuO:산화 구리(II),CaCO3:탄산 칼슘,CaCl2:염화 칼슘,NaOH:수산화 나트륨,NaHCO3:탄산수소 나트륨,Na2CO3:탄산 나트륨'),
...parse('g','AgNO3:질산 은,AgCl:염화 은,NaNO3:질산 나트륨,KNO3:질산 칼륨,KI:아이오딘화 칼륨,PbI2:아이오딘화 납,Pb(NO3)2:질산 납,BaCl2:염화 바륨,Na2SO4:황산 나트륨,BaSO4:황산 바륨,CaSO4:황산 칼슘,CuSO4:황산 구리(II),CuCl2:염화 구리(II),MgCl2:염화 마그네슘,KCl:염화 칼륨,CuS:황화 구리(II),FeS:황화 철,H2SO4:황산,HNO3:질산,Ca(OH)2:수산화 칼슘,CaO:산화 칼슘,MnO2:이산화 망가니즈,C6H12O6:포도당,CH3COOH:아세트산:초산')];
