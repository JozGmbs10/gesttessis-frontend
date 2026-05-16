import Footer from "../components/Atoms/Footer";
import Header from "../components/Atoms/Header";
import ModalRegistered from "../components/Organism/RegisteredModal";
import RegistroExternoForm from "../components/molecules/registroExterno/RegistroExternoForm";
import { useRegistroExterno } from "../hooks/useRegistroExterno";

const RegistroExterno = () => {
  const {
    formData,
    ORGANIZATIONS_OPTIONS,
    selectedOrganizacion,
    errors,
    loading,
    registeredModalRef,
    handleSelectOrganizacion,
    handleChange,
    handleKeyUp,
    handleBlur,
    handleSubmit,
    handleContinue,
  } = useRegistroExterno();

  return (
    <div className="h-screen w-screen flex flex-col bg-gray-100">
      <Header />
      <RegistroExternoForm
        formData={formData}
        options={ORGANIZATIONS_OPTIONS}
        selectedOption={selectedOrganizacion}
        errors={errors}
        loading={loading}
        onSelectOption={handleSelectOrganizacion}
        onChange={handleChange}
        onKeyUp={handleKeyUp}
        onBlur={handleBlur}
        onSubmit={handleSubmit}
      />
      <Footer />
      <ModalRegistered
        ref={registeredModalRef}
        onContinue={handleContinue}
      />
    </div>
  );
}
export default RegistroExterno;
