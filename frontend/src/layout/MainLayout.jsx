import { Layout } from "antd";

const { Header, Content, Footer } = Layout;

const MainLayout = ({ children }) => {
  return (
    <Layout style={{ minHeight: "100vh" }}>

      <Header
        style={{
          color: "#fff",
          fontSize: "20px",
          fontWeight: "bold",
        }}
      >
        Employee Directory
      </Header>

      <Content
        style={{
          padding: "40px",
          background: "#f5f5f5",
          flex: 1
        }}
      >
        {children}
      </Content>

      <Footer style={{ textAlign: "center" }}>
        Employee System ©2026
      </Footer>

    </Layout>
  );
};

export default MainLayout;