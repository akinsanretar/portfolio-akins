/**
 * Dimensions des images (généré par tools/images.py, ne pas modifier à la main).
 * imgSize(chemin) renvoie ' width="…" height="…"' à ajouter dans une balise <img> :
 * le navigateur réserve la place de l'image avant son chargement.
 */
window.IMG_SIZES = {
"assets/images/ISM_IAE_LOGO.png": [
1290,
366
],
"assets/images/LogoAgorexExpertise.webp": [
545,
608
],
"assets/images/LogoGeaRelationsEntreprises.webp": [
750,
580
],
"assets/images/LogoMobilFood.webp": [
504,
443
],
"assets/images/Logo_AKINS.webp": [
2000,
2000
],
"assets/images/Photo_LINKEDIN.webp": [
851,
744
],
"assets/images/affiche_conference.webp": [
624,
884
],
"assets/images/apple-touch-icon.png": [
180,
180
],
"assets/images/application_1.webp": [
360,
622
],
"assets/images/conference_2.webp": [
1100,
733
],
"assets/images/conference_6.webp": [
1067,
800
],
"assets/images/conseil_regional_idf.webp": [
1100,
495
],
"assets/images/diplome_bac_stmg.webp": [
1100,
730
],
"assets/images/diplome_but_gea.webp": [
1600,
1114
],
"assets/images/favicon-32.png": [
32,
32
],
"assets/images/icon-192.png": [
192,
192
],
"assets/images/img_PRO.jpg": [
600,
601
],
"assets/images/img_PRO_cutout.webp": [
600,
601
],
"assets/images/og-image.jpg": [
1200,
630
],
"assets/images/presentation_ferplay.webp": [
1067,
800
],
"assets/images/docs/fiche_agorex.webp": [
954,
1316
],
"assets/images/docs/fiche_region_idf.webp": [
952,
1348
],
"assets/images/docs/lettre_region_idf.webp": [
953,
1347
],
"assets/images/docs/lettre_sncf_optim.webp": [
953,
1348
],
"assets/images/interets/lecture_dostoievski.webp": [
900,
1200
],
"assets/images/interets/lecture_dostoievski_couverture.webp": [
600,
920
],
"assets/images/interets/lecture_schopenhauer.webp": [
900,
1200
],
"assets/images/interets/lecture_schopenhauer_couverture.webp": [
600,
924
],
"assets/images/interets/londres_1.webp": [
900,
1200
],
"assets/images/interets/londres_2.webp": [
900,
1200
],
"assets/images/interets/londres_3.webp": [
900,
1200
],
"assets/images/interets/londres_4.webp": [
900,
1200
],
"assets/images/interets/londres_5.webp": [
900,
1200
],
"assets/images/interets/londres_6.webp": [
900,
1200
],
"assets/images/interets/londres_7.webp": [
900,
1200
],
"assets/images/interets/londres_8.webp": [
900,
1200
],
"assets/images/interets/londres_9.jpg": [
900,
1200
],
"assets/images/interets/madrid_1.webp": [
900,
1200
],
"assets/images/interets/madrid_10.webp": [
900,
1200
],
"assets/images/interets/madrid_11.webp": [
900,
1200
],
"assets/images/interets/madrid_2.webp": [
900,
1200
],
"assets/images/interets/madrid_3.webp": [
900,
1200
],
"assets/images/interets/madrid_4.webp": [
900,
1200
],
"assets/images/interets/madrid_5.webp": [
900,
1200
],
"assets/images/interets/madrid_6.webp": [
1200,
900
],
"assets/images/interets/madrid_7.webp": [
1200,
900
],
"assets/images/interets/madrid_8.webp": [
900,
1200
],
"assets/images/interets/madrid_9.webp": [
900,
1200
],
"assets/images/interets/madrid_stade_apercu.webp": [
576,
1024
],
"assets/images/interets/madrid_train_apercu.webp": [
576,
1024
],
"assets/images/interets/sport_1.webp": [
720,
720
],
"assets/images/interets/sport_2.webp": [
605,
988
],
"assets/images/interets/sport_4.webp": [
450,
1000
],
"assets/images/interets/sport_5.jpg": [
450,
1000
],
"assets/images/interets/sport_6.webp": [
900,
1291
],
"assets/images/interets/voyage_1.webp": [
451,
800
],
"assets/images/interets/voyage_2.webp": [
600,
800
],
"assets/images/interets/voyage_4.webp": [
400,
800
],
"assets/images/interets/voyage_5.webp": [
400,
800
],
"assets/images/interets/voyage_6.webp": [
600,
800
],
"assets/images/interets/voyage_7.jpg": [
600,
800
],
"assets/images/interets/voyage_8.webp": [
600,
800
],
"assets/images/linkedin/post_arrivee_ouigo.webp": [
720,
960
],
"assets/images/linkedin/post_conference_ia.webp": [
800,
533
],
"assets/images/linkedin/post_master_ism_iae.jpg": [
800,
226
],
"assets/images/logos/logo_optim_services.webp": [
754,
262
],
"assets/images/logos/logo_region_idf.png": [
705,
183
],
"assets/images/ouigo/logo_ouigo.webp": [
1280,
1280
],
"assets/images/ouigo/logo_sncf_voyageurs.webp": [
2000,
1392
],
"assets/images/ouigo/train_ouigo.webp": [
2000,
1019
],
"assets/images/ouigo/video_ouigo_apercu.webp": [
1280,
720
]
};
window.imgSize = function (src) {
  var s = window.IMG_SIZES[String(src).split('?')[0]];
  return s ? ' width="' + s[0] + '" height="' + s[1] + '"' : '';
};
