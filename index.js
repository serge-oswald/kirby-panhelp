const CLE = "sergeoswald.panhelp";

function lire() {
  try {
    return localStorage.getItem(CLE) !== "non";
  } catch (e) {
    return true;
  }
}

function ecrire(actif) {
  try {
    localStorage.setItem(CLE, actif ? "oui" : "non");
  } catch (e) {}
  document.documentElement.dataset.phelp = actif ? "oui" : "non";
}

// Pose data-whenhelp sur l'élément racine du champ
const marqueur = {
  props: { whenhelp: { default: null } },
  mounted() { this.marquer(); },
  updated() { this.marquer(); },
  methods: {
    marquer() {
      const el = this.$el;
      if (!el || !el.dataset) return;
      if (this.whenhelp === null || this.whenhelp === undefined) {
        delete el.dataset.whenhelp;
      } else {
        el.dataset.whenhelp = String(this.whenhelp);
      }
    },
  },
};

window.panel.plugin("sergeoswald/panhelp", {
  created() {
    ecrire(lire());
  },
  fields: {
    helpinfo: { extends: "k-info-field", mixins: [marqueur] },
  },
  viewButtons: {
    phelp: {
      props: {
        iconOn:   { type: String, default: "question" },
        iconOff:  { type: String, default: "hidden" },
        themeOn:  { type: String, default: "" },
        themeOff: { type: String, default: "" },
      },
      data() {
        return { actif: lire() };
      },
      computed: {
        icone()   { return this.actif ? this.iconOn : this.iconOff; },
        couleur() { return (this.actif ? this.themeOn : this.themeOff) || null; },
      },
      template: `
        <k-button
          size="sm"
          :icon="icone"
          :variant="actif ? 'filled' : null"
          :theme="couleur"
          :title="actif ? 'Cliquer pour masquer l\\'aide' : 'Cliquer pour afficher l\\'aide'"
          @click="basculer"
        />
      `,
      methods: {
        basculer() {
          this.actif = !this.actif;
          ecrire(this.actif);
        },
      },
    },
  },
});
