"""Shared definitions: which CAD layer/colour becomes which 3D material."""
import math
X0,Y0,X1,Y1=-1088.0,-768.0,768.0,768.0          # model window in sheet-centred metres (x east, y north)
TILE=64.0
# ---- material ids (keep in sync with src/ground.js)
M=dict(URBAN=0,LAWN=1,MEADOW=2,LILAC=3,DRY=4,MATRIX=5,DARK=6,REED=7,GRAVEL=8,BRICK=9,SLAB=10,DECK=11,RUNWAY=12,ASPHALT=13,ROAD=14,CYCLE=15,BLUE=16,WHITE=17,WATER=18,CANAL=19,SAND=20,FOREST=21,TACTILE=22,CONC=23,BANK=24,COURT=25)
VEG={1,2,3,4,5,6,7,21,24}
HARD={8,9,10,11,12,13,14,15,16,17,20,22,23,25}
def h(s): return tuple(int(s[i:i+2],16) for i in(0,2,4))
ANCH=[]
def A(m,cols):
    for c in cols.split(): ANCH.append((h(c),M[m]))
A('LAWN','d0dab0 d0d5ab cbd1ad cfd9ad cecfad')
A('MEADOW','c3caa5 c6cba8 c2c99f c1c69e c3ca9f d2d6b4 bdc19a bdc69e b9c39d b5bf94 aeb993 aeb894 aeba8d afba8d')
A('LILAC','aca1a4'); A('DRY','cdc49b c0c092'); A('MATRIX','b5bb87 aab37b a9b181 aeb683 bac093')
A('DARK','95a170 94a374 a3ae80 9da878 adb98c 9eb797'); A('REED','a6b589 afbd9d 93aaa0')
A('GRAVEL','f4eddb faf7eb f4f0e2 ece1c9 ece1cb f5efdf'); A('BRICK','e9dec8 e9ddc6 e8dcc3 e8d9bd e7d7ba e7dcc5 e6d5bb e4dac5 e4d7bc ded8c9 d8c9af dfd2bb e2dccb d9caaa dbbe95')
A('SLAB','eae6da e4e0d3 d8d6c8 cbc8b9 d7d5c7 cecebd'); A('DECK','c9ab85 d6b88f d2b591 cfaf89 d7bc97 d9bf9c d4b693 d4b48f d6b793 d8b993 d8ba95 d7b892 d6bb96 d6b794 d6b796 d0b38d d5b590 decbaa d6b58d d5baaa d5b78f')
A('RUNWAY','a0a39d a8a89d afac9e'); A('ASPHALT','888f89 858b83'); A('ROAD','b2b5b0 b9bbb4 bfc0b6 c4c5b7 abafa3')
A('CYCLE','c7827d'); A('BLUE','7996aa'); A('WHITE','fffdf1 fffef7 fffffa fffff9 faf8e9 faf9f1 f4f2e0 edebd9 ffffff')
A('WATER','abcccf a6c6c7 9dc4c3'); A('CANAL','b4cfce a7c5c6 d8e1df'); A('SAND','e1d0ae'); A('FOREST','c3c79d'); A('TACTILE','decb92'); A('CONC','cdc7b6'); A('URBAN','f2f1ec dedcd2 e5e3da'); A('BANK','abb695 c1c7a6 dadbcb')
LAYER={'kanal_kaldirimi':'SLAB','kanal':'CANAL','cevre_su':'CANAL','su_havuz':None,'su_filtre':None,'su_depo':None,'su_sazlik':'WATER','R68_jury_entrance':None,'kuzey_tarhi':'veg','cep_zemin':'GRAVEL','bisiklet_cep':'BRICK','model_tasima':'BRICK','avlu_esik':'DECK','altlik':'URBAN','zemin':'URBAN'}
# ---- layers of drawing 70: fixed material, or (default, {colour: material}). None = not ground
def _d(d,**k): return (d,{h(c[1:]):m for c,m in k.items()})
LAYER.update({'R68_edges_verge':'LAWN','R68_base_open_land':'LAWN','R68_base_verge':'LAWN','R68_base_city_shadow':None,'R68_base_campus_shadow':None,'R68_edges_perimeter_road':'ROAD','R68_ring_shared_street':'ROAD','R68_jury_road_seam':'ROAD','R68_ring_link_to_study':None,'R68_ring_city_track_mapped':'CYCLE',
 'R68_sport_court':'COURT','R68_outer_court':'COURT','R68_sport_court_line':'WHITE','R68_sport_pad':_d('BRICK',xb4be92='LAWN',xdecdb0='GRAVEL'),'R68_outer_tennis_pad':'LAWN','R68_outer_play_surface':'SAND','R68_outer_play_mound':'LAWN',
 'R68_plaza_paving':'SLAB','R68_plaza_plank':_d('SLAB',x888f89='ASPHALT'),'R68_plaza_runway_trace':'RUNWAY','R68_plaza_runway_walk':'ASPHALT','R68_plaza_takeoff_line':'COURT','R68_plaza_date':'COURT','R68_plaza_welcome':'COURT','R68_street_gate_name':'COURT','R68_plaza_guide_strip':'TACTILE','R68_plaza_tactile_edge':'TACTILE','R68_plaza_pool_rim':'CONC','R68_plaza_bed_rim':'CONC','R68_plaza_canopy_floor':'SLAB','R68_plaza_monument_base':'CONC','R68_plaza_light_glow':None,
 'R68_street_paving':'SLAB','R68_street_course':'SLAB','R68_street_seat_apron':'SLAB','R68_plaza_pavement':'SLAB','R68_plaza_road_link':'SLAB',
 'R68_stream_bank':'MEADOW','R68_stream_wet_drift':_d('REED',xaca1a4='LILAC',xc3caa5='MEADOW'),'R68_stream_water_deep':'WATER','R68_stream_gravel':'GRAVEL','R68_stream_gravel_under_water':None,'R68_stream_reed_shelf':'REED','R68_stream_stone_block':None,'R68_stream_stepping_stone':None,'R68_stream_water_shadow':None,'R68_stream_crossing_deck':'DECK','R68_stream_crossing_stone':'SLAB',
 'R68_outer_meadow':_d('veg',xd6deb8='MEADOW',xced6aa='MEADOW',xb8c592='MATRIX',xaebb8c='MATRIX'),'R68_outer_clearing':'LAWN','R68_outer_fire_ring':'GRAVEL','R68_outer_plot':None,
 'R68_kite_long_grass':_d('MEADOW',xcfc69d='DRY',xb4c18d='MATRIX'),'R68_kite_bank':'MATRIX','R68_kite_flying_ground':'LAWN','R68_kite_mown_way':'LAWN','R68_kite_holding_line':'LAWN','R68_kite_holding_line_6':'WHITE','R68_kite_launch_strip':'GRAVEL','R68_kite_grass_step':None,'R68_kite_workshop':'BRICK',
 'R68_edges_edge_bed':_d('MEADOW',xd6cea6='DRY',xb0bd8f='MATRIX'),'R68_edges_mantle':'MATRIX','R68_edges_mantle_bed':'MATRIX','R68_edges_proposal_canal_bed':'MATRIX','R68_edges_proposal_median':'LAWN','R68_edges_proposal_pavement':'SLAB','R68_plaza_verge':'LAWN'})
def mat_of(layer,rgb,cache={}):
    k=(layer,rgb)
    if k in cache: return cache[k]
    if layer.startswith('R68_joint_'): cache[k]=M['ROAD' if rgb==h('bebbac') else 'SLAB']; return cache[k]
    if layer.endswith('_shadow') and layer.startswith('R68_'): cache[k]=None; return None
    if isinstance(LAYER.get(layer),tuple):
        d,q=LAYER[layer]; n=q.get(rgb,d)
        if n in M: cache[k]=M[n]; return cache[k]
    o=LAYER.get(layer,'veg' if layer.startswith('R68_') and layer.endswith(('_bed','_bank','_drift','_island')) else 'auto'); r=None
    if isinstance(o,tuple): o=o[0]
    if o is None: r=None
    elif o in M: r=M[o]
    else:
        best=min(ANCH,key=lambda a:(a[0][0]-rgb[0])**2*2+(a[0][1]-rgb[1])**2*4+(a[0][2]-rgb[2])**2*3 + (5000 if o=='veg' and a[1] not in VEG else 0)); r=best[1]
    cache[k]=r; return r
SHADOW={'mevcut_golge','kampus_golge','avlu_golge','su_golge'}
BUILD={'mevcut_yapi','cevre_yapi','yapi_detay'}
TREE_HINT=('agac','camlari','_tree','_trees','trees','_orchard','_forest')
PLANT_HINT=('planting','sirt_cali','sirt_otsu','meadow_perennials')
def is_tree(l): return any(t in l for t in TREE_HINT) and l not in('agac_cukuru','agac_oturma','meydan_tasi_agac')
def is_plant(l): return any(t in l for t in PLANT_HINT)
# ---- furniture layers -> (kind)
SEAT={'teras_seki','bahce_seki','esik_seki','avlu_seki','avlu_sira','agac_oturma','ahsap_oturak','koridor_oturma','giris_seki','gezi_seki','gecis_seki','cep_oturma','tribun_basamak','R68_gardens_seat','terrace_seat','etut_oturma','kampus_detay','R68_rest_furniture','R68_nodes_furniture','R68_gate_furniture','R68_cycle_furniture','R68_cycle_seat','R68_plaza_rim_seat','R68_kite_long_seat'}
TABLE={'terrace_table','ortak_masa','model_tezgah','etut_tezgah','oyun_masasi','R68_cycle_repair_bench','pazar','kiralama'}
WALL={'bahce_duvari','oturma_duvari','cep_duvar'}
POST={'direk','sacak_ayagi','kapi_ayak','avlu_dikme','bisiklet_ayak','etut_kolon','teras_ayak','su_korkuluk'}
MISC={'bisiklet_park','etut_bisiklet_park','kiralik_kilit','kiralik_terminal','bisiklet_sinyali','sergi_panosu','kapi_kiris','kapi_lamel','oyun_donatisi','R68_airfield_session_barrier','R68_airfield_session_gate','R68_airfield_wind_sock','R68_airfield_marshal_point','R68_west_guard','R68_decks_planter','terrace_waffle','etut_sacak','etut_vana','ucus_esik','su_havuz','su_filtre','su_depo'}|{'R68_'+q for q in 'sport_hoop sport_goal sport_board sport_net sport_table_tennis outer_net outer_play_post outer_plot plaza_canopy plaza_canopy_post plaza_monument plaza_map_board plaza_bin plaza_light_mast plaza_axis_light plaza_wind_pole plaza_wind_pennant plaza_session_rail street_canopy street_canopy_post street_map_board stream_stone_block stream_stepping_stone kite_canopy_post kite_info_board kite_wind_sock kite_wind_sock_13 kite_ribbon_pole kite_grass_step kite_step_front edges_bollard cycle_bay_stand'.split()}
FURN_PREFIX=('R68_campus_furniture','R68_decks_furniture','R68_west_furniture','R68_water_furniture','R68_jury_furniture','R68_sport_furniture','R68_plaza_furniture','R68_street_furniture','R68_stream_furniture','R68_outer_furniture','R68_kite_furniture','R68_edges_furniture','R68_edges_proposal_furniture')
LIGHTS={'isik','aks_isigi','giris_isigi','sundurma_isigi'}
def is_furn(l): return l in SEAT or l in TABLE or l in WALL or l in POST or l in MISC or l in LIGHTS or l.startswith(FURN_PREFIX)
def area(r):
    a=0
    for i in range(len(r)): x,y=r[i-1];X,Y=r[i]; a+=x*Y-X*y
    return a/2
