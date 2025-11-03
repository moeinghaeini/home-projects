#include <SFML/Graphics.hpp>
#include <SFML/OpenGL.hpp>
#include <vector>
#include <optional>
#include <cmath>
#include <array>

// Constants
namespace Constants {
    constexpr int WINDOW_WIDTH = 1600;
    constexpr int WINDOW_HEIGHT = 1200;
    constexpr float NEAR_PLANE = 0.1f;
    constexpr float FAR_PLANE = 100.0f;
    constexpr float FOV = 45.0f;
    constexpr int FRAMERATE_LIMIT = 60;
    constexpr float ROTATION_SPEED = 0.5f;
    constexpr int SPHERE_SEGMENTS = 64;  // High resolution
    constexpr int CYLINDER_SEGMENTS = 64;  // High resolution
    constexpr int TORUS_SEGMENTS = 64;  // High resolution
}

// 3D Vector helper
struct Vector3 {
    float x, y, z;
    Vector3(float x = 0, float y = 0, float z = 0) : x(x), y(y), z(z) {}
    Vector3 operator+(const Vector3& v) const { return Vector3(x + v.x, y + v.y, z + v.z); }
    Vector3 operator*(float s) const { return Vector3(x * s, y * s, z * s); }
    Vector3 normalize() const {
        float len = std::sqrt(x*x + y*y + z*z);
        return len > 0 ? Vector3(x/len, y/len, z/len) : Vector3(0, 0, 0);
    }
};

// Camera controls
struct Camera {
    float angleX = 25.0f;      // Slightly steeper angle to see torus below
    float angleY = 35.0f;      // Better starting angle for 3/4 view
    float distance = 12.0f;     // Further back to see all shapes clearly
    float centerX = 0.0f;       // Center point X
    float centerY = -0.5f;     // Slight downward offset to include torus
    float centerZ = 0.0f;       // Center point Z
    
    void update() {
        angleY += Constants::ROTATION_SPEED;
        if (angleY > 360.0f) angleY -= 360.0f;
    }
    
    void apply() {
        glMatrixMode(GL_MODELVIEW);
        glLoadIdentity();
        // Move camera back
        glTranslatef(0, 0, -distance);
        // Rotate to view angle
        glRotatef(angleX, 1, 0, 0);
        glRotatef(angleY, 0, 1, 0);
        // Center the view on the shape group
        glTranslatef(-centerX, -centerY, -centerZ);
    }
};

// High-quality 3D shape renderer
class ShapeRenderer3D {
public:
    // Cube with smooth normals
    static void renderCube(float size, const Vector3& color, const Vector3& position) {
        glPushMatrix();
        glTranslatef(position.x, position.y, position.z);
        glColor3f(color.x, color.y, color.z);
        
        float s = size / 2.0f;
        
        glBegin(GL_QUADS);
        // Front face
        glNormal3f(0, 0, 1);
        glVertex3f(-s, -s, s); glVertex3f(s, -s, s);
        glVertex3f(s, s, s); glVertex3f(-s, s, s);
        
        // Back face
        glNormal3f(0, 0, -1);
        glVertex3f(s, -s, -s); glVertex3f(-s, -s, -s);
        glVertex3f(-s, s, -s); glVertex3f(s, s, -s);
        
        // Top face
        glNormal3f(0, 1, 0);
        glVertex3f(-s, s, s); glVertex3f(s, s, s);
        glVertex3f(s, s, -s); glVertex3f(-s, s, -s);
        
        // Bottom face
        glNormal3f(0, -1, 0);
        glVertex3f(-s, -s, -s); glVertex3f(s, -s, -s);
        glVertex3f(s, -s, s); glVertex3f(-s, -s, s);
        
        // Right face
        glNormal3f(1, 0, 0);
        glVertex3f(s, -s, s); glVertex3f(s, -s, -s);
        glVertex3f(s, s, -s); glVertex3f(s, s, s);
        
        // Left face
        glNormal3f(-1, 0, 0);
        glVertex3f(-s, -s, -s); glVertex3f(-s, -s, s);
        glVertex3f(-s, s, s); glVertex3f(-s, s, -s);
        glEnd();
        
        glPopMatrix();
    }
    
    // High-resolution sphere
    static void renderSphere(float radius, const Vector3& color, const Vector3& position) {
        glPushMatrix();
        glTranslatef(position.x, position.y, position.z);
        glColor3f(color.x, color.y, color.z);
        
        int segments = Constants::SPHERE_SEGMENTS;
        int rings = segments / 2;
        
        for (int i = 0; i <= rings; ++i) {
            float theta1 = M_PI * i / rings;
            float theta2 = M_PI * (i + 1) / rings;
            
            glBegin(GL_QUAD_STRIP);
            for (int j = 0; j <= segments; ++j) {
                float phi = 2.0f * M_PI * j / segments;
                
                float x1 = radius * std::sin(theta1) * std::cos(phi);
                float y1 = radius * std::cos(theta1);
                float z1 = radius * std::sin(theta1) * std::sin(phi);
                
                float x2 = radius * std::sin(theta2) * std::cos(phi);
                float y2 = radius * std::cos(theta2);
                float z2 = radius * std::sin(theta2) * std::sin(phi);
                
                Vector3 n1 = Vector3(x1, y1, z1).normalize();
                Vector3 n2 = Vector3(x2, y2, z2).normalize();
                
                glNormal3f(n1.x, n1.y, n1.z);
                glVertex3f(x1, y1, z1);
                glNormal3f(n2.x, n2.y, n2.z);
                glVertex3f(x2, y2, z2);
            }
            glEnd();
        }
        
        glPopMatrix();
    }
    
    // High-resolution cylinder
    static void renderCylinder(float radius, float height, const Vector3& color, const Vector3& position) {
        glPushMatrix();
        glTranslatef(position.x, position.y, position.z);
        glColor3f(color.x, color.y, color.z);
        
        int segments = Constants::CYLINDER_SEGMENTS;
        float h = height / 2.0f;
        
        // Side surface
        glBegin(GL_QUAD_STRIP);
        for (int i = 0; i <= segments; ++i) {
            float angle = 2.0f * M_PI * i / segments;
            float x = radius * std::cos(angle);
            float z = radius * std::sin(angle);
            Vector3 n = Vector3(x, 0, z).normalize();
            
            glNormal3f(n.x, n.y, n.z);
            glVertex3f(x, h, z);
            glVertex3f(x, -h, z);
        }
        glEnd();
        
        // Top cap
        glBegin(GL_TRIANGLE_FAN);
        glNormal3f(0, 1, 0);
        glVertex3f(0, h, 0);
        for (int i = 0; i <= segments; ++i) {
            float angle = 2.0f * M_PI * i / segments;
            glVertex3f(radius * std::cos(angle), h, radius * std::sin(angle));
        }
        glEnd();
        
        // Bottom cap
        glBegin(GL_TRIANGLE_FAN);
        glNormal3f(0, -1, 0);
        glVertex3f(0, -h, 0);
        for (int i = segments; i >= 0; --i) {
            float angle = 2.0f * M_PI * i / segments;
            glVertex3f(radius * std::cos(angle), -h, radius * std::sin(angle));
        }
        glEnd();
        
        glPopMatrix();
    }
    
    // Pyramid (tetrahedron-like)
    static void renderPyramid(float baseSize, float height, const Vector3& color, const Vector3& position) {
        glPushMatrix();
        glTranslatef(position.x, position.y, position.z);
        glColor3f(color.x, color.y, color.z);
        
        float s = baseSize / 2.0f;
        float h = height;
        
        glBegin(GL_TRIANGLES);
        // Base
        glNormal3f(0, -1, 0);
        glVertex3f(-s, 0, -s);
        glVertex3f(s, 0, -s);
        glVertex3f(s, 0, s);
        
        glVertex3f(-s, 0, -s);
        glVertex3f(s, 0, s);
        glVertex3f(-s, 0, s);
        
        // Front face
        Vector3 n1 = Vector3(0, h, s).normalize();
        glNormal3f(n1.x, n1.y, n1.z);
        glVertex3f(0, h, 0);
        glVertex3f(-s, 0, s);
        glVertex3f(s, 0, s);
        
        // Right face
        Vector3 n2 = Vector3(s, h, 0).normalize();
        glNormal3f(n2.x, n2.y, n2.z);
        glVertex3f(0, h, 0);
        glVertex3f(s, 0, s);
        glVertex3f(s, 0, -s);
        
        // Back face
        Vector3 n3 = Vector3(0, h, -s).normalize();
        glNormal3f(n3.x, n3.y, n3.z);
        glVertex3f(0, h, 0);
        glVertex3f(s, 0, -s);
        glVertex3f(-s, 0, -s);
        
        // Left face
        Vector3 n4 = Vector3(-s, h, 0).normalize();
        glNormal3f(n4.x, n4.y, n4.z);
        glVertex3f(0, h, 0);
        glVertex3f(-s, 0, -s);
        glVertex3f(-s, 0, s);
        glEnd();
        
        glPopMatrix();
    }
    
    // High-resolution torus
    static void renderTorus(float majorRadius, float minorRadius, const Vector3& color, const Vector3& position) {
        glPushMatrix();
        glTranslatef(position.x, position.y, position.z);
        glColor3f(color.x, color.y, color.z);
        
        int majorSegments = Constants::TORUS_SEGMENTS;
        int minorSegments = Constants::TORUS_SEGMENTS / 2;
        
        for (int i = 0; i < majorSegments; ++i) {
            float theta1 = 2.0f * M_PI * i / majorSegments;
            float theta2 = 2.0f * M_PI * (i + 1) / majorSegments;
            
            glBegin(GL_QUAD_STRIP);
            for (int j = 0; j <= minorSegments; ++j) {
                float phi = 2.0f * M_PI * j / minorSegments;
                
                float cosTheta1 = std::cos(theta1);
                float sinTheta1 = std::sin(theta1);
                float cosTheta2 = std::cos(theta2);
                float sinTheta2 = std::sin(theta2);
                float cosPhi = std::cos(phi);
                float sinPhi = std::sin(phi);
                
                float x1 = (majorRadius + minorRadius * cosPhi) * cosTheta1;
                float y1 = minorRadius * sinPhi;
                float z1 = (majorRadius + minorRadius * cosPhi) * sinTheta1;
                
                float x2 = (majorRadius + minorRadius * cosPhi) * cosTheta2;
                float y2 = minorRadius * sinPhi;
                float z2 = (majorRadius + minorRadius * cosPhi) * sinTheta2;
                
                Vector3 n1 = Vector3(
                    cosTheta1 * cosPhi,
                    sinPhi,
                    sinTheta1 * cosPhi
                ).normalize();
                Vector3 n2 = Vector3(
                    cosTheta2 * cosPhi,
                    sinPhi,
                    sinTheta2 * cosPhi
                ).normalize();
                
                glNormal3f(n1.x, n1.y, n1.z);
                glVertex3f(x1, y1, z1);
                glNormal3f(n2.x, n2.y, n2.z);
                glVertex3f(x2, y2, z2);
            }
            glEnd();
        }
        
        glPopMatrix();
    }
};

// Setup OpenGL for 3D rendering
void setupOpenGL(int width, int height) {
    glEnable(GL_DEPTH_TEST);
    glDepthFunc(GL_LESS);
    
    glEnable(GL_LIGHTING);
    glEnable(GL_LIGHT0);
    glEnable(GL_COLOR_MATERIAL);
    glColorMaterial(GL_FRONT_AND_BACK, GL_AMBIENT_AND_DIFFUSE);
    
    // Light properties
    GLfloat lightPos[] = {5.0f, 5.0f, 5.0f, 1.0f};
    GLfloat lightAmbient[] = {0.3f, 0.3f, 0.3f, 1.0f};
    GLfloat lightDiffuse[] = {0.8f, 0.8f, 0.8f, 1.0f};
    GLfloat lightSpecular[] = {1.0f, 1.0f, 1.0f, 1.0f};
    
    glLightfv(GL_LIGHT0, GL_POSITION, lightPos);
    glLightfv(GL_LIGHT0, GL_AMBIENT, lightAmbient);
    glLightfv(GL_LIGHT0, GL_DIFFUSE, lightDiffuse);
    glLightfv(GL_LIGHT0, GL_SPECULAR, lightSpecular);
    
    // Material properties
    GLfloat shininess[] = {50.0f};
    glMaterialfv(GL_FRONT, GL_SHININESS, shininess);
    
    // Perspective projection matrix
    glMatrixMode(GL_PROJECTION);
    glLoadIdentity();
    float aspect = static_cast<float>(width) / height;
    float fovRad = Constants::FOV * M_PI / 180.0f;
    float f = 1.0f / std::tan(fovRad / 2.0f);
    float range = Constants::FAR_PLANE - Constants::NEAR_PLANE;
    
    float proj[16] = {
        f / aspect, 0, 0, 0,
        0, f, 0, 0,
        0, 0, -(Constants::FAR_PLANE + Constants::NEAR_PLANE) / range, -1,
        0, 0, -2 * Constants::FAR_PLANE * Constants::NEAR_PLANE / range, 0
    };
    glLoadMatrixf(proj);
    
    glMatrixMode(GL_MODELVIEW);
    
    glClearColor(0.1f, 0.1f, 0.15f, 1.0f);
}

// Event handler
bool handleEvents(sf::RenderWindow& window, Camera& camera) {
    while (const std::optional<sf::Event> event = window.pollEvent()) {
        if (event.has_value()) {
            if (event->is<sf::Event::Closed>()) {
                return false;
            }
            if (const auto* keyPressed = event->getIf<sf::Event::KeyPressed>()) {
                if (keyPressed->code == sf::Keyboard::Key::Escape) {
                    return false;
                }
                // Camera controls
                if (keyPressed->code == sf::Keyboard::Key::Up) {
                    camera.angleX += 5.0f;
                }
                if (keyPressed->code == sf::Keyboard::Key::Down) {
                    camera.angleX -= 5.0f;
                }
                if (keyPressed->code == sf::Keyboard::Key::Left) {
                    camera.angleY -= 5.0f;
                }
                if (keyPressed->code == sf::Keyboard::Key::Right) {
                    camera.angleY += 5.0f;
                }
            }
        }
    }
    return true;
}

int main() {
    // Create window with OpenGL context
    sf::ContextSettings settings;
    settings.depthBits = 24;
    settings.stencilBits = 8;
    settings.antiAliasingLevel = 4;
    settings.majorVersion = 2;
    settings.minorVersion = 1;
    
    sf::RenderWindow window(
        sf::VideoMode(sf::Vector2u(Constants::WINDOW_WIDTH, Constants::WINDOW_HEIGHT)),
        "3D Geometric Shapes - High Quality",
        sf::Style::Default,
        sf::State::Windowed,
        settings
    );
    window.setFramerateLimit(Constants::FRAMERATE_LIMIT);
    
    // Activate OpenGL context
    (void)window.setActive();
    
    // Setup OpenGL
    setupOpenGL(Constants::WINDOW_WIDTH, Constants::WINDOW_HEIGHT);
    
    // Camera - optimized for viewing all 5 shapes
    Camera camera;
    
    // Shape positions and colors
    std::array<Vector3, 5> positions = {
        Vector3(-3.0f, 0, 0),  // Cube
        Vector3(-1.0f, 0, 0),  // Sphere
        Vector3(1.0f, 0, 0),   // Cylinder
        Vector3(3.0f, 0, 0),   // Pyramid
        Vector3(0, -2.5f, 0)   // Torus (below)
    };
    
    std::array<Vector3, 5> colors = {
        Vector3(1.0f, 0.4f, 0.4f),  // Red cube
        Vector3(0.4f, 1.0f, 0.4f),  // Green sphere
        Vector3(0.4f, 0.4f, 1.0f),  // Blue cylinder
        Vector3(1.0f, 1.0f, 0.4f),  // Yellow pyramid
        Vector3(1.0f, 0.4f, 1.0f)   // Magenta torus
    };
    
    // Main loop
    while (window.isOpen()) {
        if (!handleEvents(window, camera)) {
            window.close();
            break;
        }
        
        camera.update();
        
        // Clear
        glClear(GL_COLOR_BUFFER_BIT | GL_DEPTH_BUFFER_BIT);
        
        // Apply camera
        camera.apply();
        
        // Render all 5 shapes
        ShapeRenderer3D::renderCube(1.2f, colors[0], positions[0]);
        ShapeRenderer3D::renderSphere(0.6f, colors[1], positions[1]);
        ShapeRenderer3D::renderCylinder(0.5f, 1.2f, colors[2], positions[2]);
        ShapeRenderer3D::renderPyramid(1.0f, 1.2f, colors[3], positions[3]);
        ShapeRenderer3D::renderTorus(0.4f, 0.25f, colors[4], positions[4]);
        
        // Display
        window.display();
    }
    
    return 0;
}
