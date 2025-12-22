import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Services from "./pages/Services";
import CarteGrise from "./pages/CarteGrise";
import ChangementTitulaire from "./pages/ChangementTitulaire";
import DeclarationAchat from "./pages/DeclarationAchat";
import DeclarationAchatConfirmation from "./pages/DeclarationAchatConfirmation";
import PaiementAccompagnement from "./pages/PaiementAccompagnement";
import EnregistrerVente from "./pages/EnregistrerVente";
import EnregistrerVentePaiement from "./pages/EnregistrerVentePaiement";
import Duplicata from "./pages/Duplicata";
import DuplicataConfirmation from "./pages/DuplicataConfirmation";
import DuplicataPaiement from "./pages/DuplicataPaiement";
import FicheIdentification from "./pages/FicheIdentification";
import ImmatriculationWW from "./pages/ImmatriculationWW";
import ImmatriculationWWConfirmation from "./pages/ImmatriculationWWConfirmation";
import ChangementAdresse from "./pages/ChangementAdresse";
import ChangementAdresseConfirmation from "./pages/ChangementAdresseConfirmation";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/carte-grise" element={<CarteGrise />} />
          <Route path="/services/carte-grise/changement-titulaire" element={<ChangementTitulaire />} />
          <Route path="/services/carte-grise/changement-titulaire/paiement" element={<PaiementAccompagnement />} />
          <Route path="/services/carte-grise/declaration-achat" element={<DeclarationAchat />} />
          <Route path="/services/carte-grise/declaration-achat/confirmation" element={<DeclarationAchatConfirmation />} />
          <Route path="/services/carte-grise/enregistrer-vente" element={<EnregistrerVente />} />
          <Route path="/services/carte-grise/enregistrer-vente/paiement" element={<EnregistrerVentePaiement />} />
          <Route path="/services/carte-grise/duplicata" element={<Duplicata />} />
          <Route path="/services/carte-grise/duplicata/confirmation" element={<DuplicataConfirmation />} />
          <Route path="/services/carte-grise/duplicata/paiement" element={<DuplicataPaiement />} />
          <Route path="/services/carte-grise/fiche-identification" element={<FicheIdentification />} />
          <Route path="/services/carte-grise/immatriculation-ww" element={<ImmatriculationWW />} />
          <Route path="/services/carte-grise/immatriculation-ww/confirmation" element={<ImmatriculationWWConfirmation />} />
          <Route path="/services/carte-grise/changement-adresse" element={<ChangementAdresse />} />
          <Route path="/services/carte-grise/changement-adresse/confirmation" element={<ChangementAdresseConfirmation />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
